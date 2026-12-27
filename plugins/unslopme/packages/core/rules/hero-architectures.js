/**
 * Eight non-split hero architectures.
 *
 * Every entry ships a layout blueprint, a self-contained HTML starter, and a
 * CSS starter. The starters use `--u-*` custom properties so any UnslopMe
 * palette can be dropped on top. None of them uses the two-column
 * copy-left/image-right opener.
 */

import { stableHash } from '../lib/text.js';

const BASE_VARS = `--u-canvas: #0b0f14;
  --u-ink: #f1f5f9;
  --u-muted: #9aa9bd;
  --u-surface: #131a23;
  --u-raised: #1a2431;
  --u-accent: #14b8a6;
  --u-on-accent: #04110f;
  --u-border: #243040;
  --u-radius: 18px;`;

/**
 * @typedef {object} HeroArchitecture
 * @property {string} id
 * @property {string} name
 * @property {string} tagline
 * @property {string} description
 * @property {string[]} bestFor
 * @property {object} blueprint
 * @property {string} html
 * @property {string} css
 * @property {Array<{label: string, test: Function}>} signals
 */

/** @type {HeroArchitecture[]} */
export const HERO_ARCHITECTURES = [
  {
    id: 'full-bleed-stage',
    name: 'Full-bleed stage with bottom bar',
    tagline: 'The whole viewport is the composition; the words sit in a bar at its foot.',
    description:
      'A scene, canvas, video, or CSS stage fills the viewport. Navigation floats at the top, and a single horizontal bar anchors the headline, one line of support, and one action at the bottom. Nothing competes with the stage.',
    bestFor: ['3D or WebGL product tours', 'Studios with strong imagery', 'Events and launches', 'Single-product sites'],
    blueprint: {
      layout: 'single full-viewport layer plus a bottom bar',
      tracks: ['100svh stage', 'auto bottom bar'],
      zones: ['stage (absolute, inset 0)', 'top nav (absolute)', 'bottom bar (grid: label, title, action)'],
      notes: ['One headline maximum', 'Action sits in the bar, not floating mid-stage', 'Disable the render loop for prefers-reduced-motion'],
    },
    signals: [
      { label: 'stage class', test: (html, css) => /(?:u-hero--stage|class="[^"]*\b(?:stage|immersive|full-?bleed)\b)/i.test(html) },
      { label: 'viewport-height stage', test: (html, css) => /(?:100svh|100dvh|100vh)/.test(css) },
      { label: 'canvas or 3D layer', test: (html) => /<(canvas|model-viewer)\b/i.test(html) },
      { label: 'bottom bar', test: (html, css) => /u-hero__bar|hero-bar|bottom-bar/i.test(html + css) },
    ],
    html: `<section class="u-hero u-hero--stage" aria-labelledby="stage-title">
  <div class="u-stage" aria-hidden="true">
    <div class="u-stage__ring u-stage__ring--outer"></div>
    <div class="u-stage__ring u-stage__ring--inner"></div>
    <div class="u-stage__core"></div>
    <div class="u-stage__tick u-stage__tick--a"></div>
    <div class="u-stage__tick u-stage__tick--b"></div>
  </div>

  <nav class="u-stage__nav" aria-label="Primary">
    <span class="u-stage__mark">FIELD / NOTES</span>
    <a class="u-stage__link" href="#archive">Archive</a>
  </nav>

  <div class="u-hero__bar">
    <p class="u-stage__label">Independent recording studio</p>
    <h1 class="u-hero__title" id="stage-title">Sound shaped in real rooms</h1>
    <a class="u-hero__cta" href="#work">Hear the archive</a>
  </div>
</section>`,
    css: `.u-hero--stage {
  ${BASE_VARS}
  position: relative;
  min-height: 100svh;
  display: grid;
  align-content: end;
  overflow: hidden;
  padding: 24px 24px 40px;
  background: var(--u-canvas);
  color: var(--u-ink);
  font-family: "Switzer", "Helvetica Neue", Arial, sans-serif;
}

.u-stage { position: absolute; inset: 0; }
.u-stage__ring {
  position: absolute; left: 50%; top: 46%;
  border: 1px solid var(--u-border);
  border-radius: 50%;
  transform: translate(-50%, -50%);
}
.u-stage__ring--outer { width: min(76vw, 900px); aspect-ratio: 1; }
.u-stage__ring--inner { width: min(46vw, 540px); aspect-ratio: 1; border-color: var(--u-accent); opacity: 0.55; }
.u-stage__core {
  position: absolute; left: 50%; top: 46%;
  width: min(14vw, 160px); aspect-ratio: 1;
  border-radius: 50%;
  background: var(--u-accent);
  transform: translate(-50%, -50%);
  filter: saturate(1.05);
}
.u-stage__tick { position: absolute; height: 1px; width: 18vw; background: var(--u-border); left: 4vw; }
.u-stage__tick--a { top: 26%; }
.u-stage__tick--b { top: 68%; left: auto; right: 4vw; }

.u-stage__nav {
  position: absolute; inset: 0 0 auto 0;
  display: flex; justify-content: space-between; align-items: center;
  padding: 24px;
}
.u-stage__mark { font-family: "Commit Mono", ui-monospace, monospace; font-size: 12px; letter-spacing: 0.04em; }
.u-stage__link { color: var(--u-ink); text-decoration: none; font-size: 14px; border-bottom: 1px solid var(--u-accent); padding-bottom: 2px; }

.u-hero__bar {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  grid-template-areas: "label cta" "title cta";
  gap: 8px 32px;
  align-items: end;
  padding-top: 20px;
  border-top: 1px solid var(--u-border);
}
.u-stage__label { grid-area: label; margin: 0; color: var(--u-muted); font-size: 14px; }
.u-hero__title {
  grid-area: title; margin: 0;
  font-size: clamp(2.4rem, 7vw, 5.6rem);
  line-height: 0.95;
  letter-spacing: -0.015em;
  font-weight: 600;
  max-width: 18ch;
}
.u-hero__cta {
  grid-area: cta; align-self: end;
  display: inline-flex; align-items: center; gap: 10px;
  padding: 14px 22px;
  background: var(--u-accent); color: var(--u-on-accent);
  border-radius: 999px; text-decoration: none; font-weight: 600;
}

@media (max-width: 720px) {
  .u-hero__bar { grid-template-columns: 1fr; grid-template-areas: "label" "title" "cta"; }
  .u-hero__cta { justify-self: start; margin-top: 12px; }
}
@media (prefers-reduced-motion: no-preference) {
  .u-stage__ring--inner { animation: u-breathe 9s ease-in-out infinite; }
  @keyframes u-breathe {
    0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.55; }
    50% { transform: translate(-50%, -50%) scale(1.06); opacity: 0.3; }
  }
}
@media (prefers-reduced-motion: reduce) {
  .u-stage__ring--inner { animation: none; }
}`,
  },
  {
    id: 'top-band-filmstrip',
    name: 'Oversized top band over a filmstrip',
    tagline: 'Type takes the top of the page; a strip of real work runs underneath.',
    description:
      'One enormous headline occupies the top band with a single action, then a horizontal filmstrip of proof slides beneath it. The strip is the hero image: several real artefacts instead of one decorative render.',
    bestFor: ['Portfolios and archives', 'Print, photography, and product catalogues', 'Studios with many artefacts', 'Editorial launches'],
    blueprint: {
      layout: 'two stacked bands: type, then a horizontal strip',
      tracks: ['auto type band', 'clamp(260px, 38vh, 420px) filmstrip'],
      zones: ['headline + action row', 'scroll-snapped frames'],
      notes: ['Headline is the largest object on the page', 'Frames must be real work, not placeholders', 'Add keyboard scrolling and scroll-snap'],
    },
    signals: [
      { label: 'band class', test: (html) => /u-hero--band|u-band__title|top-band/i.test(html) },
      { label: 'filmstrip', test: (html, css) => /filmstrip|marquee|scroll-snap|overflow-x/i.test(html + css) },
      { label: 'repeated frames', test: (html) => (html.match(/<figure\b/gi) || []).length >= 3 },
      { label: 'oversized display type', test: (html, css) => /clamp\([^)]{0,40}(?:[7-9]|1[0-9])vw|font-size:\s*(?:[4-9]rem|[6-9]\dpx|\d{3}px)/.test(css) },
    ],
    html: `<section class="u-hero u-hero--band" aria-labelledby="band-title">
  <div class="u-band">
    <p class="u-band__note">A print archive for people who still cut paper</p>
    <h1 class="u-band__title" id="band-title">Two inks, one press, forty years of paper</h1>
    <a class="u-band__cta" href="#catalog">Browse the catalogue</a>
  </div>

  <div class="u-filmstrip" role="list" aria-label="Recent prints">
    <figure class="u-filmstrip__frame" role="listitem">
      <span class="u-filmstrip__tag">Risograph</span>
      <figcaption>Two inks on 160gsm</figcaption>
    </figure>
    <figure class="u-filmstrip__frame u-filmstrip__frame--alt" role="listitem">
      <span class="u-filmstrip__tag">Letterpress</span>
      <figcaption>Blind deboss, 2024</figcaption>
    </figure>
    <figure class="u-filmstrip__frame" role="listitem">
      <span class="u-filmstrip__tag">Screenprint</span>
      <figcaption>Four-colour pull</figcaption>
    </figure>
    <figure class="u-filmstrip__frame u-filmstrip__frame--alt" role="listitem">
      <span class="u-filmstrip__tag">Booklet</span>
      <figcaption>Stab binding, 48pp</figcaption>
    </figure>
  </div>
</section>`,
    css: `.u-hero--band {
  ${BASE_VARS}
  background: var(--u-canvas);
  color: var(--u-ink);
  font-family: "Switzer", "Helvetica Neue", Arial, sans-serif;
  padding: 40px 0 0;
}

.u-band { padding: 0 24px 32px; display: grid; gap: 18px; }
.u-band__note { margin: 0; color: var(--u-muted); font-size: 14px; }
.u-band__title {
  margin: 0;
  font-size: clamp(3rem, 9.4vw, 8.6rem);
  line-height: 0.88;
  letter-spacing: -0.02em;
  font-weight: 600;
  max-width: 15ch;
}
.u-band__cta {
  justify-self: start;
  color: var(--u-ink);
  text-decoration: none;
  padding: 10px 0;
  border-bottom: 2px solid var(--u-accent);
  font-weight: 600;
}

.u-filmstrip {
  display: flex;
  gap: 14px;
  padding: 0 24px 24px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: thin;
}
.u-filmstrip__frame {
  position: relative;
  flex: 0 0 clamp(200px, 26vw, 320px);
  aspect-ratio: 4 / 5;
  scroll-snap-align: start;
  margin: 0;
  padding: 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: var(--u-surface);
  border: 1px solid var(--u-border);
  border-radius: var(--u-radius);
}
.u-filmstrip__frame--alt { background: var(--u-raised); }
.u-filmstrip__frame::after {
  content: "";
  position: absolute; inset: 12px;
  border: 1px solid var(--u-border);
  border-radius: calc(var(--u-radius) - 8px);
  pointer-events: none;
}
.u-filmstrip__tag { font-family: "Commit Mono", ui-monospace, monospace; font-size: 12px; color: var(--u-accent); }
.u-filmstrip__frame figcaption { font-size: 14px; color: var(--u-muted); }

@media (max-width: 640px) {
  .u-band { padding-bottom: 24px; }
  .u-filmstrip { padding-inline: 16px; }
}`,
  },
  {
    id: 'bento-mosaic',
    name: 'Asymmetric bento mosaic',
    tagline: 'One lead tile carries the promise; the rest prove it at different sizes.',
    description:
      'A mosaic of tiles with deliberately different spans. The lead tile holds the headline, a stat tile holds a number, a media tile holds real work, and a quote tile holds a customer sentence. Hierarchy comes from area, not from a repeated card.',
    bestFor: ['Products with several proof types', 'Feature launches', 'Agencies showing range', 'Dashboards with a marketing front'],
    blueprint: {
      layout: 'CSS grid with named areas and mixed spans',
      tracks: ['repeat(4, minmax(0, 1fr))', 'auto rows'],
      zones: ['lead (2x2)', 'stat (1x1)', 'media (2x1)', 'quote (1x1)', 'action (1x1)'],
      notes: ['No tile may repeat another tile size', 'Lead tile gets the only large type', 'Keep tile count between four and six'],
    },
    signals: [
      { label: 'bento class', test: (html) => /u-hero--bento|u-bento|bento/i.test(html) },
      { label: 'mixed grid spans', test: (html, css) => /col-span|grid-column:\s*span|grid-template-areas/i.test(html + css) },
      { label: 'multiple tile sizes', test: (html) => (html.match(/bento__tile--/g) || []).length >= 3 },
      { label: 'stat tile', test: (html) => /<strong>\s*\d/.test(html) },
    ],
    html: `<section class="u-hero u-hero--bento" aria-labelledby="bento-title">
  <div class="u-bento">
    <article class="u-bento__tile u-bento__tile--lead">
      <h1 class="u-bento__title" id="bento-title">Logistics that read the weather</h1>
      <p class="u-bento__lede">Routes rebuilt every six hours around wind, ice, and port delays.</p>
      <a class="u-bento__cta" href="#routes">See live routes</a>
    </article>

    <article class="u-bento__tile u-bento__tile--stat">
      <strong class="u-bento__stat">38%</strong>
      <span class="u-bento__stat-label">fewer empty miles last quarter</span>
    </article>

    <article class="u-bento__tile u-bento__tile--media" aria-label="Route map preview">
      <div class="u-bento__map" aria-hidden="true">
        <span class="u-bento__pin u-bento__pin--a"></span>
        <span class="u-bento__pin u-bento__pin--b"></span>
        <span class="u-bento__pin u-bento__pin__line"></span>
      </div>
    </article>

    <article class="u-bento__tile u-bento__tile--quote">
      <blockquote>“We stopped guessing which crossings would hold.”</blockquote>
      <cite>Fleet lead, North Sea operator</cite>
    </article>
  </div>
</section>`,
    css: `.u-hero--bento {
  ${BASE_VARS}
  background: var(--u-canvas);
  color: var(--u-ink);
  font-family: "Switzer", "Helvetica Neue", Arial, sans-serif;
  padding: 32px 24px 56px;
}
.u-bento {
  display: grid;
  gap: 14px;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  grid-template-areas:
    "lead lead stat media"
    "lead lead quote media";
  max-width: 1200px;
  margin-inline: auto;
}
.u-bento__tile {
  background: var(--u-surface);
  border: 1px solid var(--u-border);
  border-radius: var(--u-radius);
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: 180px;
}
.u-bento__tile--lead { grid-area: lead; background: var(--u-raised); justify-content: center; padding: 40px; }
.u-bento__tile--stat { grid-area: stat; justify-content: center; }
.u-bento__tile--media { grid-area: media; padding: 0; overflow: hidden; }
.u-bento__tile--quote { grid-area: quote; justify-content: space-between; }

.u-bento__title { margin: 0; font-size: clamp(2rem, 4.6vw, 3.8rem); line-height: 1.02; letter-spacing: -0.015em; font-weight: 600; max-width: 16ch; }
.u-bento__lede { margin: 0; color: var(--u-muted); max-width: 40ch; }
.u-bento__cta { color: var(--u-accent); text-decoration: none; font-weight: 600; }
.u-bento__stat { font-size: clamp(2.6rem, 5vw, 4rem); line-height: 1; letter-spacing: -0.02em; }
.u-bento__stat-label { color: var(--u-muted); font-size: 14px; }
.u-bento__tile--quote blockquote { margin: 0; font-size: 1.15rem; line-height: 1.4; }
.u-bento__tile--quote cite { color: var(--u-muted); font-size: 13px; font-style: normal; }

.u-bento__map {
  position: relative; flex: 1; min-height: 240px;
  background:
    repeating-linear-gradient(0deg, transparent 0 31px, var(--u-border) 31px 32px),
    repeating-linear-gradient(90deg, transparent 0 31px, var(--u-border) 31px 32px),
    var(--u-surface);
}
.u-bento__pin { position: absolute; width: 12px; height: 12px; border-radius: 50%; background: var(--u-accent); }
.u-bento__pin--a { left: 22%; top: 34%; }
.u-bento__pin--b { left: 68%; top: 62%; }
.u-bento__pin__line { left: 40%; top: 80%; background: var(--u-ink); }

@media (max-width: 860px) {
  .u-bento {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-areas:
      "lead lead"
      "stat quote"
      "media media";
  }
  .u-bento__tile--lead { padding: 28px; }
}`,
  },
  {
    id: 'floating-monolith',
    name: 'Centered floating monolith',
    tagline: 'One narrow slab of type, floating on a quiet field.',
    description:
      'A single centered column of type sits on a lifted panel, surrounded by a tinted field and a wide margin. It reads like a title page: one idea, one action, nothing to scan past.',
    bestFor: ['Single-product companies', 'Type foundries', 'Publications and newsletters', 'Coming-soon and launch pages'],
    blueprint: {
      layout: 'centered column on a full-bleed field',
      tracks: ['minmax(320px, 640px) content', '1fr field'],
      zones: ['field (background)', 'monolith (padding, shadow, radius)', 'action row'],
      notes: ['Keep the slab under six lines of type', 'One action, optionally a quiet secondary link', 'No image inside the slab'],
    },
    signals: [
      { label: 'monolith class', test: (html) => /u-hero--monolith|u-monolith/i.test(html) },
      { label: 'centered narrow column', test: (html, css) => /max-width:\s*(?:3[0-9]|4[0-9]|5[0-9]|6[0-9])ch|place-items:\s*center|align-items:\s*center/.test(css) },
      { label: 'single panel', test: (html) => (html.match(/u-monolith__panel|class="[^"]*monolith[^"]*"/gi) || []).length >= 1 },
      { label: 'no hero image', test: (html) => !/<(img|picture|video|canvas)\b/i.test(html) },
    ],
    html: `<section class="u-hero u-hero--monolith" aria-labelledby="monolith-title">
  <div class="u-monolith">
    <p class="u-monolith__note">Independent type foundry, since 2014</p>
    <h1 class="u-monolith__title" id="monolith-title">Letters with a spine</h1>
    <p class="u-monolith__lede">Eleven families drawn for long documents, small interfaces, and signage that has to be read from across a street.</p>
    <div class="u-monolith__actions">
      <a class="u-monolith__cta" href="#families">See the families</a>
      <a class="u-monolith__quiet" href="#licensing">Licensing</a>
    </div>
  </div>
</section>`,
    css: `.u-hero--monolith {
  ${BASE_VARS}
  min-height: 92svh;
  display: grid;
  place-items: center;
  padding: 96px 24px;
  background:
    linear-gradient(var(--u-border) 1px, transparent 1px) 0 0 / 100% 96px,
    var(--u-canvas);
  color: var(--u-ink);
  font-family: "Switzer", "Helvetica Neue", Arial, sans-serif;
}
.u-monolith {
  width: min(100%, 620px);
  padding: clamp(32px, 6vw, 64px);
  background: var(--u-surface);
  border: 1px solid var(--u-border);
  border-radius: var(--u-radius);
  box-shadow: 0 40px 80px -48px rgba(0, 0, 0, 0.6);
  display: grid;
  gap: 20px;
  justify-items: center;
  text-align: center;
}
.u-monolith__note { margin: 0; color: var(--u-muted); font-size: 13px; }
.u-monolith__title {
  margin: 0;
  font-size: clamp(2.8rem, 7vw, 5rem);
  line-height: 0.98;
  letter-spacing: -0.02em;
  font-weight: 600;
  max-width: 12ch;
}
.u-monolith__lede { margin: 0; color: var(--u-muted); max-width: 44ch; line-height: 1.55; }
.u-monolith__actions { display: flex; flex-wrap: wrap; gap: 20px; align-items: center; justify-content: center; }
.u-monolith__cta {
  padding: 14px 26px;
  background: var(--u-accent);
  color: var(--u-on-accent);
  border-radius: 999px;
  text-decoration: none;
  font-weight: 600;
}
.u-monolith__quiet { color: var(--u-ink); text-decoration: none; border-bottom: 1px solid var(--u-border); padding-bottom: 3px; }`,
  },
  {
    id: 'editorial-panorama',
    name: 'Flipped editorial with a left-bleed panorama',
    tagline: 'Type sits right; a real panorama bleeds off the left edge.',
    description:
      'The copy block is right-aligned and narrow, while a wide image or scene starts at the left screen edge and runs behind the type. The asymmetry is horizontal, not a two-column split with a boxed screenshot.',
    bestFor: ['Photographers and filmmakers', 'Travel and hospitality', 'Architecture practices', 'Long-form brand stories'],
    blueprint: {
      layout: 'absolute panorama plus right-aligned copy column',
      tracks: ['58vw panorama', 'minmax(320px, 460px) copy'],
      zones: ['panorama (absolute, left 0, full height)', 'copy (right, aligned end)', 'caption on the panorama'],
      notes: ['Copy must remain readable over the image edge', 'Keep the panorama edge sharp, no soft masks', 'On mobile the copy comes first, the image follows'],
    },
    signals: [
      { label: 'panorama class', test: (html) => /u-hero--panorama|u-panorama/i.test(html) },
      { label: 'left-bleed media', test: (html, css) => /left:\s*0|inset:\s*0 auto 0 0|object-position:\s*left/.test(css) },
      { label: 'right-aligned copy', test: (html, css) => /text-align:\s*right|align-items:\s*end|justify-items:\s*end/.test(css) },
      { label: 'wide media', test: (html, css) => /5[0-9]vw|6[0-9]vw|width:\s*7[0-9]%/.test(css) },
    ],
    html: `<section class="u-hero u-hero--panorama" aria-labelledby="panorama-title">
  <figure class="u-panorama">
    <div class="u-panorama__scene" role="img" aria-label="Salt flats at low tide, photographed from the ridge"></div>
    <figcaption>Salt flats, low tide, 06:12</figcaption>
  </figure>

  <div class="u-panorama__copy">
    <p class="u-panorama__eyebrow">Field work, 2019 to 2026</p>
    <h1 class="u-panorama__title" id="panorama-title">Places that only exist at one hour</h1>
    <p class="u-panorama__lede">A seven-year survey of landscapes that disappear with the tide, the season, or the light.</p>
    <a class="u-panorama__cta" href="#series">Open the series</a>
  </div>
</section>`,
    css: `.u-hero--panorama {
  ${BASE_VARS}
  position: relative;
  min-height: 86svh;
  display: grid;
  align-items: center;
  justify-items: end;
  padding: 72px 24px;
  background: var(--u-canvas);
  color: var(--u-ink);
  font-family: "Switzer", "Helvetica Neue", Arial, sans-serif;
  overflow: hidden;
}
.u-panorama {
  position: absolute;
  inset: 0 auto 0 0;
  width: 56vw;
  margin: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 10px;
  padding: 24px;
}
.u-panorama__scene {
  position: absolute; inset: 0;
  background:
    radial-gradient(120% 90% at 20% 15%, rgba(255, 255, 255, 0.16), transparent 60%),
    linear-gradient(160deg, var(--u-raised) 0%, var(--u-surface) 42%, var(--u-canvas) 100%);
}
.u-panorama__scene::after {
  content: "";
  position: absolute; inset: auto 0 22% 0;
  height: 1px; background: var(--u-accent); opacity: 0.7;
}
.u-panorama figcaption {
  position: relative;
  font-family: "Commit Mono", ui-monospace, monospace;
  font-size: 12px;
  color: var(--u-muted);
}
.u-panorama__copy {
  position: relative;
  width: min(100%, 440px);
  display: grid;
  gap: 18px;
  justify-items: end;
  text-align: right;
  padding: 32px;
  background: color-mix(in srgb, var(--u-canvas) 82%, transparent);
  border: 1px solid var(--u-border);
  border-radius: var(--u-radius);
  backdrop-filter: none;
}
.u-panorama__eyebrow { margin: 0; color: var(--u-accent); font-size: 13px; }
.u-panorama__title {
  margin: 0;
  font-size: clamp(2.4rem, 5.4vw, 4.2rem);
  line-height: 1.0;
  letter-spacing: -0.015em;
  font-weight: 600;
  max-width: 13ch;
}
.u-panorama__lede { margin: 0; color: var(--u-muted); max-width: 38ch; line-height: 1.55; }
.u-panorama__cta { color: var(--u-ink); text-decoration: none; border-bottom: 2px solid var(--u-accent); padding-bottom: 4px; font-weight: 600; }

@media (max-width: 900px) {
  .u-hero--panorama { grid-template-rows: auto minmax(280px, 46vh); justify-items: stretch; padding: 0; }
  .u-panorama { position: relative; inset: auto; width: 100%; grid-row: 2; }
  .u-panorama__copy { width: 100%; justify-items: start; text-align: left; border: 0; border-radius: 0; padding: 40px 24px; grid-row: 1; background: transparent; }
}`,
  },
  {
    id: 'diagonal-staircase',
    name: 'Stepped diagonal staircase',
    tagline: 'Three columns step down the page like a staircase.',
    description:
      'The headline sits in the first column, and the next two columns start progressively lower, each carrying one distinct piece of evidence. The diagonal guides the eye instead of splitting it in half.',
    bestFor: ['Service businesses with three offers', 'Process-led products', 'Studios with a clear method', 'Courses and programs'],
    blueprint: {
      layout: 'three columns with descending vertical offsets',
      tracks: ['repeat(3, minmax(0, 1fr))'],
      zones: ['headline column (offset 0)', 'evidence column (offset +96px)', 'action column (offset +192px)'],
      notes: ['Offsets must be multiples of the spacing scale', 'Collapse to a single column under 820px', 'Each step needs different content, not the same card three times'],
    },
    signals: [
      { label: 'staircase class', test: (html) => /u-hero--stairs|u-stairs/i.test(html) },
      { label: 'vertical offsets', test: (html, css) => /margin-top:\s*calc\(|translateY\(|--step/.test(css) },
      { label: 'three step columns', test: (html) => (html.match(/u-stairs__step/g) || []).length >= 3 },
      { label: 'grid of three', test: (html, css) => /repeat\(3/.test(css) },
    ],
    html: `<section class="u-hero u-hero--stairs" aria-labelledby="stairs-title">
  <div class="u-stairs">
    <article class="u-stairs__step" style="--step: 0">
      <h1 class="u-stairs__title" id="stairs-title">A studio that stays for the maintenance</h1>
      <p class="u-stairs__lede">We design, build, and keep the systems we hand over.</p>
    </article>

    <article class="u-stairs__step" style="--step: 1">
      <h2 class="u-stairs__label">Survey</h2>
      <p>Two weeks inside your workflow before a single screen is drawn.</p>
      <a class="u-stairs__link" href="#survey">How the survey works</a>
    </article>

    <article class="u-stairs__step" style="--step: 2">
      <h2 class="u-stairs__label">Build</h2>
      <p>Small releases every Friday, with the people who will maintain them.</p>
      <a class="u-stairs__link" href="#build">See a release log</a>
    </article>
  </div>
</section>`,
    css: `.u-hero--stairs {
  ${BASE_VARS}
  background: var(--u-canvas);
  color: var(--u-ink);
  font-family: "Switzer", "Helvetica Neue", Arial, sans-serif;
  padding: 64px 24px 96px;
}
.u-stairs {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 28px;
  max-width: 1200px;
  margin-inline: auto;
  align-items: start;
}
.u-stairs__step {
  margin-top: calc(var(--step, 0) * 92px);
  padding-top: 20px;
  border-top: 1px solid var(--u-border);
  display: grid;
  gap: 14px;
}
.u-stairs__step[style*="--step: 1"] { border-top-color: var(--u-accent); }
.u-stairs__title {
  margin: 0;
  font-size: clamp(2rem, 3.6vw, 3.1rem);
  line-height: 1.02;
  letter-spacing: -0.015em;
  font-weight: 600;
  max-width: 14ch;
}
.u-stairs__label { margin: 0; font-size: 1.05rem; font-weight: 600; color: var(--u-accent); }
.u-stairs__lede, .u-stairs__step p { margin: 0; color: var(--u-muted); line-height: 1.6; max-width: 34ch; }
.u-stairs__link { color: var(--u-ink); text-decoration: none; border-bottom: 1px solid var(--u-border); padding-bottom: 3px; justify-self: start; }

@media (max-width: 820px) {
  .u-stairs { grid-template-columns: 1fr; }
  .u-stairs__step { margin-top: 0; }
}`,
  },
  {
    id: 'index-directory',
    name: 'Index-first directory hero',
    tagline: 'The first screen is a living index of what the company does.',
    description:
      'Instead of one promise, the hero is a directory: rows of offers, each with a name and a description, opening into detail on hover or focus. It communicates breadth immediately and stays useful as the company grows.',
    bestFor: ['Consultancies and agencies', 'Law and finance practices', 'Platforms with many capabilities', 'Documentation and knowledge products'],
    blueprint: {
      layout: 'intro block plus a full-width row list',
      tracks: ['minmax(280px, 420px) intro', '1fr rows'],
      zones: ['intro (title + one sentence)', 'rows (name, detail, arrow)', 'preview panel on hover (desktop only)'],
      notes: ['Rows are links, not buttons', 'Keep row height equal', 'Show the detail text inline on mobile'],
    },
    signals: [
      { label: 'directory class', test: (html) => /u-hero--directory|u-directory/i.test(html) },
      { label: 'row list', test: (html) => /<(ol|ul)[^>]*u-directory__list|<a[^>]*u-directory__row/.test(html) },
      { label: 'several rows', test: (html) => (html.match(/u-directory__row/g) || []).length >= 3 },
      { label: 'hover preview', test: (html, css) => /hover|focus-within/.test(css) && /transition/.test(css) },
    ],
    html: `<section class="u-hero u-hero--directory" aria-labelledby="directory-title">
  <div class="u-directory__intro">
    <h1 class="u-directory__title" id="directory-title">Practice areas</h1>
    <p class="u-directory__lede">Four teams, one review standard. Every engagement includes the people who wrote the policy.</p>
  </div>

  <ol class="u-directory__list">
    <li>
      <a class="u-directory__row" href="#product">
        <span class="u-directory__name">Product strategy</span>
        <span class="u-directory__detail">Research, positioning, roadmaps</span>
        <span class="u-directory__arrow" aria-hidden="true">+</span>
      </a>
    </li>
    <li>
      <a class="u-directory__row" href="#systems">
        <span class="u-directory__name">Design systems</span>
        <span class="u-directory__detail">Tokens, components, governance</span>
        <span class="u-directory__arrow" aria-hidden="true">+</span>
      </a>
    </li>
    <li>
      <a class="u-directory__row" href="#engineering">
        <span class="u-directory__name">Front-end engineering</span>
        <span class="u-directory__detail">Accessibility, performance, releases</span>
        <span class="u-directory__arrow" aria-hidden="true">+</span>
      </a>
    </li>
    <li>
      <a class="u-directory__row" href="#review">
        <span class="u-directory__name">Design review</span>
        <span class="u-directory__detail">Monthly critique with your team</span>
        <span class="u-directory__arrow" aria-hidden="true">+</span>
      </a>
    </li>
  </ol>
</section>`,
    css: `.u-hero--directory {
  ${BASE_VARS}
  background: var(--u-canvas);
  color: var(--u-ink);
  font-family: "Switzer", "Helvetica Neue", Arial, sans-serif;
  display: grid;
  grid-template-columns: minmax(280px, 380px) minmax(0, 1fr);
  gap: 48px;
  padding: 72px 24px 88px;
  max-width: 1200px;
  margin-inline: auto;
}
.u-directory__intro { display: grid; gap: 16px; align-content: start; }
.u-directory__title { margin: 0; font-size: clamp(2.4rem, 4.6vw, 3.8rem); line-height: 1; letter-spacing: -0.02em; font-weight: 600; }
.u-directory__lede { margin: 0; color: var(--u-muted); line-height: 1.6; max-width: 34ch; }

.u-directory__list { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--u-border); }
.u-directory__row {
  display: grid;
  grid-template-columns: minmax(140px, 0.9fr) 1.4fr auto;
  gap: 18px;
  align-items: center;
  padding: 22px 8px;
  border-bottom: 1px solid var(--u-border);
  color: var(--u-ink);
  text-decoration: none;
  transition: padding 160ms ease, background 160ms ease;
}
.u-directory__row:hover, .u-directory__row:focus-visible { padding-inline: 20px; background: var(--u-surface); outline: none; }
.u-directory__row:focus-visible { box-shadow: inset 0 0 0 2px var(--u-accent); }
.u-directory__name { font-size: 1.2rem; font-weight: 600; }
.u-directory__detail { color: var(--u-muted); font-size: 0.95rem; }
.u-directory__arrow { font-size: 1.4rem; color: var(--u-accent); }

@media (max-width: 860px) {
  .u-hero--directory { grid-template-columns: 1fr; gap: 28px; padding-top: 48px; }
  .u-directory__row { grid-template-columns: 1fr auto; }
  .u-directory__detail { grid-column: 1 / -1; }
}
@media (prefers-reduced-motion: reduce) {
  .u-directory__row { transition: none; }
}`,
  },
  {
    id: 'accordion-bands',
    name: 'Full-width horizontal accordion bands',
    tagline: 'The whole hero is four bands; the active one opens and the others wait.',
    description:
      'Four full-height bands sit side by side. Hover or keyboard focus expands one band to reveal its sentence and action while the others compress to their labels. It turns the hero into a small navigable world.',
    bestFor: ['Multi-service studios', 'Museums and cultural programs', 'Festivals with tracks', 'Companies with four clear pillars'],
    blueprint: {
      layout: 'flex row of four bands, one expanded',
      tracks: ['flex 1 1 0 for each band', 'flex 2.4 for the active band'],
      zones: ['band label (always visible)', 'band body (revealed)', 'one action inside the active band'],
      notes: ['Bands must be real links or buttons', 'Keyboard focus opens a band, never hover only', 'Stack into rows under 760px'],
    },
    signals: [
      { label: 'accordion class', test: (html) => /u-hero--accordion|u-accordion/i.test(html) },
      { label: 'flex bands', test: (html, css) => /u-accordion__band|flex:\s*1/.test(html + css) },
      { label: 'four bands', test: (html) => (html.match(/u-accordion__band/g) || []).length >= 3 },
      { label: 'focus-within expansion', test: (html, css) => /:focus-within|:hover/.test(css) },
    ],
    html: `<section class="u-hero u-hero--accordion" aria-labelledby="accordion-title">
  <h1 class="u-visually-hidden" id="accordion-title">What the museum runs</h1>
  <div class="u-accordion">
    <a class="u-accordion__band" href="#exhibitions">
      <span class="u-accordion__label">Exhibitions</span>
      <span class="u-accordion__body">Twelve rooms, four seasons, one continuous program.</span>
    </a>
    <a class="u-accordion__band" href="#archive">
      <span class="u-accordion__label">Archive</span>
      <span class="u-accordion__body">Ninety thousand objects, open to researchers by appointment.</span>
    </a>
    <a class="u-accordion__band" href="#workshops">
      <span class="u-accordion__label">Workshops</span>
      <span class="u-accordion__body">Weekend sessions in the print and ceramics studios.</span>
    </a>
    <a class="u-accordion__band" href="#visit">
      <span class="u-accordion__label">Visit</span>
      <span class="u-accordion__body">Open Wednesday to Sunday, ten until six.</span>
    </a>
  </div>
</section>`,
    css: `.u-hero--accordion {
  ${BASE_VARS}
  background: var(--u-canvas);
  color: var(--u-ink);
  font-family: "Switzer", "Helvetica Neue", Arial, sans-serif;
  padding: 0;
  min-height: 88svh;
  display: grid;
}
.u-accordion { display: flex; min-height: 88svh; }
.u-accordion__band {
  position: relative;
  flex: 1 1 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 14px;
  padding: 32px 24px;
  border-left: 1px solid var(--u-border);
  color: var(--u-ink);
  text-decoration: none;
  overflow: hidden;
  transition: flex-grow 260ms ease, background 200ms ease;
}
.u-accordion__band:first-child { border-left: 0; }
.u-accordion__band:hover, .u-accordion__band:focus-visible { flex-grow: 2.6; background: var(--u-surface); outline: none; }
.u-accordion__band:focus-visible { box-shadow: inset 0 0 0 2px var(--u-accent); }
.u-accordion__label {
  font-size: clamp(1.3rem, 2.4vw, 2rem);
  font-weight: 600;
  letter-spacing: -0.01em;
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  align-self: flex-start;
}
.u-accordion__band:hover .u-accordion__label,
.u-accordion__band:focus-visible .u-accordion__label { writing-mode: horizontal-tb; transform: none; }
.u-accordion__body {
  max-width: 28ch;
  color: var(--u-muted);
  line-height: 1.5;
  opacity: 0;
  transition: opacity 200ms ease;
}
.u-accordion__band:hover .u-accordion__body,
.u-accordion__band:focus-visible .u-accordion__body { opacity: 1; }

.u-visually-hidden {
  position: absolute; width: 1px; height: 1px;
  margin: -1px; padding: 0; overflow: hidden;
  clip: rect(0 0 0 0); white-space: nowrap; border: 0;
}

@media (max-width: 760px) {
  .u-accordion { flex-direction: column; min-height: auto; }
  .u-accordion__band { border-left: 0; border-top: 1px solid var(--u-border); flex: none; }
  .u-accordion__label { writing-mode: horizontal-tb; transform: none; }
  .u-accordion__body { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) {
  .u-accordion__band, .u-accordion__body { transition: none; }
}`,
  },
];

/** Look up an architecture by id, name, or index. */
export function getHeroArchitecture(idOrIndex) {
  if (typeof idOrIndex === 'number') return HERO_ARCHITECTURES[idOrIndex] || null;
  const value = String(idOrIndex || '').toLowerCase();
  return (
    HERO_ARCHITECTURES.find((architecture) => architecture.id === value) ||
    HERO_ARCHITECTURES.find((architecture) => architecture.name.toLowerCase() === value) ||
    null
  );
}

export function heroIds() {
  return HERO_ARCHITECTURES.map((architecture) => architecture.id);
}

/**
 * Detect which architecture a piece of markup is closest to.
 *
 * @param {string|{html?: string, css?: string}} input
 * @returns {{id: string|null, name: string|null, confidence: number, matches: string[],
 *   alternatives: Array<{id: string, score: number}>}}
 */
export function detectHeroArchitecture(input) {
  const html = typeof input === 'string' ? input : String(input?.html || '');
  const css = typeof input === 'string' ? '' : String(input?.css || '');
  const scores = HERO_ARCHITECTURES.map((architecture) => {
    const matches = [];
    for (const signal of architecture.signals) {
      let hit = false;
      try {
        hit = Boolean(signal.test(html, css));
      } catch {
        hit = false;
      }
      if (hit) matches.push(signal.label);
    }
    const score = matches.length + (architecture.signals.length - matches.length) * 0;
    return { id: architecture.id, name: architecture.name, score, matches };
  }).sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
  const best = scores[0];
  const total = HERO_ARCHITECTURES[0].signals.length || 4;
  if (!best || best.score < 2) {
    return { id: null, name: null, confidence: 0, matches: best?.matches || [], alternatives: [] };
  }
  return {
    id: best.id,
    name: best.name,
    confidence: Math.round((best.score / total) * 100) / 100,
    matches: best.matches,
    alternatives: scores.slice(1, 4).map(({ id, score }) => ({ id, score })),
  };
}

/**
 * Pick one architecture deterministically, optionally excluding ids.
 * @param {{seed?: string, exclude?: string[]}} [options]
 */
export function suggestHero(options = {}) {
  const exclude = new Set(options.exclude || []);
  const pool = HERO_ARCHITECTURES.filter((architecture) => !exclude.has(architecture.id));
  const list = pool.length ? pool : HERO_ARCHITECTURES;
  return list[stableHash(options.seed || 'unslopme') % list.length];
}

/** Describe every architecture without the starter code. */
export function listHeroArchitectures() {
  return HERO_ARCHITECTURES.map(({ html, css, signals, ...rest }) => rest);
}

/** Full starter for one architecture. */
export function heroStarter(idOrIndex) {
  const architecture = getHeroArchitecture(idOrIndex);
  if (!architecture) return null;
  return {
    id: architecture.id,
    name: architecture.name,
    html: architecture.html,
    css: architecture.css,
    blueprint: architecture.blueprint,
  };
}

/** Render a starter whose palette variables come from a generated palette. */
export function renderHeroWithPalette(idOrIndex, palette) {
  const starter = heroStarter(idOrIndex);
  if (!starter) return null;
  if (!palette?.roles) return starter;
  const aliases = { dominant: 'canvas', onAccent: 'on-accent' };
  const overrides = Object.entries(palette.roles)
    .map(([role, value]) => `  --u-${aliases[role] || role}: ${value.hex};`)
    .join('\n');
  const css = `.u-hero {\n${overrides}\n}\n\n${starter.css.replace(/\n  --u-[^;]+;/g, '')}`;
  return { ...starter, css, palette: palette.id || palette.name || null };
}

/**
 * Eight non-split hero architectures.
 *
 * Each blueprint is a real starter: markup, CSS and a Tailwind equivalent that
 * produce the layout without a two-column "copy left / image right" frame.
 * They read the same tokens as the palette generator:
 *
 *   --canvas  page background      --surface  raised panel
 *   --ink     headlines and body   --muted    secondary copy
 *   --accent  one action colour    --accent-ink  text on the accent
 */

const tokens = `:root {
  --canvas: #0B1524;
  --surface: #13253A;
  --ink: #E7EFF8;
  --muted: #93A8C0;
  --accent: #FF5A26;
  --accent-ink: #200A03;
  --type-display: "Switzer", "Helvetica Neue", Arial, sans-serif;
  --type-body: "Switzer", "Helvetica Neue", Arial, sans-serif;
}
* { box-sizing: border-box; }
body { margin: 0; background: var(--canvas); color: var(--ink); font-family: var(--type-body); }
`;

export const HERO_ARCHITECTURES = [
  {
    id: 'stage-and-bar',
    name: 'Full-bleed stage with a bottom control bar',
    summary:
      'The hero is one full-viewport stage — a 3D scene, a video, or a single photograph — with the headline pinned top-left and a thin control bar along the bottom edge carrying the action and an index.',
    bestFor: 'Immersive product sites, studios with one strong visual, anything with a WebGL or photographic centrepiece.',
    why: 'The visual is the page, not a column beside the text. Type sits on the image with a scrim, so there is no second column to balance.',
    structure: [
      'Full-bleed `<section>` at `min-height: 100svh`, one `<figure>` or `<canvas>` filling it',
      'Headline block anchored top-left with fluid clamp() size',
      'Bottom bar: left = short index (01 — Studio), right = primary action',
      'Scrim: a single directional gradient only behind the type, measured for contrast'
    ],
    html: `<section class="hero-stage" aria-labelledby="hero-title">
  <canvas class="hero-stage__canvas" id="stage" aria-hidden="true"></canvas>
  <div class="hero-stage__scrim" aria-hidden="true"></div>

  <div class="hero-stage__top">
    <p class="hero-stage__kicker">Kestrel Shipyard · est. 1987</p>
    <h1 class="hero-stage__title" id="hero-title">Hulls built for water<br />nobody has charted</h1>
  </div>

  <div class="hero-stage__bar">
    <p class="hero-stage__index">01 / 04 — Deep-water programme</p>
    <a class="hero-stage__cta" href="#programme">See the build process</a>
  </div>
</section>`,
    css: `${tokens}
.hero-stage {
  position: relative;
  min-height: 100svh;
  display: grid;
  grid-template-rows: 1fr auto;
  padding: clamp(1.5rem, 4vw, 3.5rem);
  overflow: hidden;
  isolation: isolate;
}
.hero-stage__canvas { position: absolute; inset: 0; width: 100%; height: 100%; z-index: -2; }
.hero-stage__scrim {
  position: absolute; inset: 0; z-index: -1;
  background: linear-gradient(200deg, color-mix(in oklab, var(--canvas) 78%, transparent) 0%, transparent 55%);
}
.hero-stage__title {
  margin: 0;
  max-width: 18ch;
  font-family: var(--type-display);
  font-size: clamp(2.6rem, 7vw, 6.5rem);
  line-height: 0.94;
  letter-spacing: -0.02em;
}
.hero-stage__kicker { margin: 0 0 1.2rem; color: var(--muted); font-size: clamp(0.8rem, 1vw, 0.95rem); }
.hero-stage__top { align-self: start; }
.hero-stage__bar {
  display: flex; flex-wrap: wrap; gap: 1rem;
  align-items: center; justify-content: space-between;
  padding-top: 1rem;
  border-top: 1px solid color-mix(in oklab, var(--ink) 18%, transparent);
  font-size: 0.9rem;
}
.hero-stage__index { margin: 0; color: var(--muted); }
.hero-stage__cta {
  display: inline-flex; align-items: center; gap: 0.6rem;
  padding: 0.85rem 1.4rem; border-radius: 2px;
  background: var(--accent); color: var(--accent-ink);
  text-decoration: none; font-weight: 600;
}
.hero-stage__cta:focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) { .hero-stage__canvas { display: none; } }
`,
    tailwind: `<section class="relative isolate grid min-h-[100svh] grid-rows-[1fr_auto] overflow-hidden p-6 md:p-14 bg-canvas text-ink">
  <canvas class="absolute inset-0 -z-20 h-full w-full" aria-hidden="true"></canvas>
  <div class="absolute inset-0 -z-10 bg-gradient-to-bl from-canvas/80 via-transparent to-transparent"></div>

  <div class="self-start">
    <p class="mb-4 text-muted">Kestrel Shipyard · est. 1987</p>
    <h1 class="max-w-[18ch] text-[clamp(2.6rem,7vw,6.5rem)] leading-[0.94] tracking-[-0.02em]">
      Hulls built for water<br />nobody has charted
    </h1>
  </div>

  <div class="flex flex-wrap items-center justify-between gap-4 border-t border-ink/20 pt-4">
    <p class="text-sm text-muted">01 / 04 — Deep-water programme</p>
    <a href="#programme" class="rounded-sm bg-accent px-6 py-3 font-semibold text-accent-ink">See the build process</a>
  </div>
</section>`,
    motion: 'Render frame one statically, start the loop only when the section intersects and `prefers-reduced-motion` is not reduce.',
    a11y: 'Canvas is `aria-hidden`; the headline carries the meaning. The scrim must keep text at 4.5:1 — measure the darkest and lightest frame.',
    pitfalls: ['A mockup floating in the middle of the stage turns this back into a split hero', 'Autoplaying video with no pause control']
  },
  {
    id: 'top-band-filmstrip',
    name: 'Oversized top-band type over a filmstrip',
    summary:
      'One enormous line of type spans the full width at the top of the page, cut off by the viewport edge, with a horizontal filmstrip of four to six images running underneath and bleeding off both sides.',
    bestFor: 'Editorial studios, photographers, architecture practices, annual reports.',
    why: 'Type is the layout and the images form their own horizontal band, so there is no left/right comparison to make.',
    structure: [
      'Type set at `clamp(3rem, 13vw, 12rem)` with `text-wrap: balance`, allowed to clip at the right edge',
      'Hairline rule under the band with a small caption row',
      'Filmstrip: `display: flex` with `overflow-x: auto`, `scroll-snap-type: x mandatory`, first image offset by `-8vw`',
      'Optional vertical label on the far left'
    ],
    html: `<section class="hero-band" aria-labelledby="hero-title">
  <h1 class="hero-band__type" id="hero-title">Paper, ink,<br />and the weather</h1>

  <div class="hero-band__meta">
    <p>Volume 12 — Coastal light</p>
    <a href="#issue">Read the issue</a>
  </div>

  <ul class="hero-band__strip" aria-label="Selected spreads">
    <li><img src="/img/spread-01.jpg" alt="Salt marsh at low tide" width="640" height="420" loading="eager" /></li>
    <li><img src="/img/spread-02.jpg" alt="Harbour wall in fog" width="640" height="420" /></li>
    <li><img src="/img/spread-03.jpg" alt="Net mending on the quay" width="640" height="420" /></li>
    <li><img src="/img/spread-04.jpg" alt="Dawn over the estuary" width="640" height="420" /></li>
  </ul>
</section>`,
    css: `${tokens}
.hero-band { padding: clamp(1.5rem, 4vw, 3rem) 0 clamp(2rem, 5vw, 4rem); overflow: hidden; }
.hero-band__type {
  margin: 0 0 clamp(1.5rem, 3vw, 2.5rem);
  padding-left: clamp(1rem, 4vw, 3rem);
  font-family: var(--type-display);
  font-size: clamp(3rem, 13vw, 12rem);
  line-height: 0.82;
  letter-spacing: -0.035em;
  text-wrap: balance;
}
.hero-band__meta {
  display: flex; justify-content: space-between; gap: 1rem;
  margin: 0 clamp(1rem, 4vw, 3rem) clamp(1.5rem, 3vw, 2.5rem);
  padding-top: 0.9rem;
  border-top: 1px solid color-mix(in oklab, var(--ink) 22%, transparent);
  font-size: 0.9rem; color: var(--muted);
}
.hero-band__meta a { color: var(--ink); text-underline-offset: 4px; }
.hero-band__strip {
  display: flex; gap: clamp(0.75rem, 1.5vw, 1.25rem);
  margin: 0; padding: 0 0 0 clamp(1rem, 4vw, 3rem); list-style: none;
  overflow-x: auto; scroll-snap-type: x mandatory;
  scrollbar-width: thin;
}
.hero-band__strip li { flex: 0 0 min(46vw, 420px); scroll-snap-align: start; }
.hero-band__strip img { display: block; width: 100%; height: auto; aspect-ratio: 3 / 2; object-fit: cover; }
@media (max-width: 640px) { .hero-band__type { font-size: clamp(2.4rem, 15vw, 5rem); } }
`,
    tailwind: `<section class="overflow-hidden bg-canvas pb-16 pt-8 text-ink">
  <h1 class="m-0 pl-4 text-[clamp(3rem,13vw,12rem)] leading-[0.82] tracking-[-0.035em] md:pl-12">
    Paper, ink,<br />and the weather
  </h1>
  <div class="mx-4 mt-6 flex justify-between gap-4 border-t border-ink/20 pt-3 text-sm text-muted md:mx-12">
    <p>Volume 12 — Coastal light</p>
    <a class="text-ink underline underline-offset-4" href="#issue">Read the issue</a>
  </div>
  <ul class="mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto pl-4 md:pl-12">
    <li class="w-[46vw] max-w-[420px] shrink-0 snap-start"><img class="aspect-[3/2] w-full object-cover" src="/img/spread-01.jpg" alt="Salt marsh at low tide" /></li>
  </ul>
</section>`,
    motion: 'Images fade in with a 200ms opacity only after decode; the strip uses native scroll, never a JS marquee.',
    a11y: 'Keep the strip keyboard-scrollable (`tabindex="0"` on the list or reachable children) and give every image a real alt string.',
    pitfalls: ['A giant word nobody can read at 390px wide — clamp the minimum size', 'More than six images turns the hero into a gallery']
  },
  {
    id: 'bento-mosaic',
    name: 'Asymmetric bento mosaic',
    summary:
      'A single mosaic of unequal panels: one wide panel carries the headline and action, a tall panel holds the main visual, and two small panels carry a fact, a quote or a detail crop. Nothing is symmetrical.',
    bestFor: 'Product launches, dashboards with a point of view, studios showing range.',
    why: 'Unequal panels create hierarchy inside one block instead of a text column next to an image column.',
    structure: [
      'CSS grid: `grid-template-columns: repeat(12, 1fr)` on desktop, 6 on tablet, 1 on mobile',
      'Headline panel spans 7 columns and 2 rows; visual spans 5 × 2; two small panels fill the remainder',
      'One panel bleeds to the page edge to break the frame',
      'Panel radii differ (0 and 2px), never a uniform 24px round'
    ],
    html: `<section class="hero-mosaic" aria-labelledby="hero-title">
  <div class="hero-mosaic__grid">
    <article class="hero-mosaic__cell hero-mosaic__cell--lead">
      <p class="hero-mosaic__label">Field recorder · v3</p>
      <h1 id="hero-title">Every sound on the coast, logged by hand</h1>
      <a class="hero-mosaic__cta" href="#order">Reserve a unit</a>
    </article>

    <figure class="hero-mosaic__cell hero-mosaic__cell--visual">
      <img src="/img/recorder-macro.jpg" alt="Windshield and capsule of the field recorder" width="900" height="1200" />
    </figure>

    <article class="hero-mosaic__cell hero-mosaic__cell--fact">
      <p class="hero-mosaic__big">38 h</p>
      <p>Continuous recording on one charge, at 96 kHz.</p>
    </article>

    <article class="hero-mosaic__cell hero-mosaic__cell--quote">
      <blockquote>“It survived a week of salt spray and one very curious seal.”</blockquote>
      <cite>— Orkney field team</cite>
    </article>
  </div>
</section>`,
    css: `${tokens}
.hero-mosaic { padding: clamp(1rem, 3vw, 2rem); }
.hero-mosaic__grid {
  display: grid; gap: clamp(0.6rem, 1.2vw, 1rem);
  grid-template-columns: repeat(12, 1fr);
  grid-auto-rows: minmax(120px, auto);
}
.hero-mosaic__cell {
  background: var(--surface);
  border-radius: 2px;
  padding: clamp(1.1rem, 2vw, 2rem);
  margin: 0;
  display: flex; flex-direction: column; justify-content: flex-end; gap: 0.9rem;
}
.hero-mosaic__cell--lead { grid-column: 1 / span 7; grid-row: 1 / span 2; justify-content: space-between; }
.hero-mosaic__cell--visual { grid-column: 8 / span 5; grid-row: 1 / span 2; padding: 0; overflow: hidden; }
.hero-mosaic__cell--fact { grid-column: 1 / span 4; }
.hero-mosaic__cell--quote { grid-column: 5 / span 8; }
.hero-mosaic__cell--visual img { width: 100%; height: 100%; object-fit: cover; }
.hero-mosaic__cell--lead h1 {
  margin: 0; font-family: var(--type-display);
  font-size: clamp(2rem, 4.6vw, 4.2rem); line-height: 0.98; letter-spacing: -0.02em;
  max-width: 16ch;
}
.hero-mosaic__label { margin: 0; font-size: 0.85rem; color: var(--muted); }
.hero-mosaic__big { margin: 0; font-size: clamp(2.4rem, 4vw, 3.4rem); font-family: var(--type-display); }
.hero-mosaic__cta {
  align-self: start; padding: 0.8rem 1.3rem; border-radius: 2px;
  background: var(--accent); color: var(--accent-ink);
  text-decoration: none; font-weight: 600;
}
.hero-mosaic__cell--fact p, .hero-mosaic__cell--quote blockquote { margin: 0; color: var(--muted); font-size: 0.95rem; line-height: 1.5; }
.hero-mosaic__cell--quote cite { color: var(--ink); font-size: 0.85rem; font-style: normal; }
@media (max-width: 900px) {
  .hero-mosaic__grid { grid-template-columns: repeat(6, 1fr); }
  .hero-mosaic__cell--lead, .hero-mosaic__cell--visual { grid-column: 1 / -1; grid-row: auto; }
  .hero-mosaic__cell--fact { grid-column: 1 / span 2; }
  .hero-mosaic__cell--quote { grid-column: 3 / span 4; }
}
@media (max-width: 560px) {
  .hero-mosaic__cell--fact, .hero-mosaic__cell--quote { grid-column: 1 / -1; }
}
`,
    tailwind: `<section class="p-4 text-ink md:p-8">
  <div class="grid grid-cols-6 gap-3 lg:grid-cols-12">
    <article class="col-span-6 flex flex-col justify-between gap-4 rounded-sm bg-surface p-6 lg:col-span-7 lg:row-span-2">
      <p class="text-sm text-muted">Field recorder · v3</p>
      <h1 class="max-w-[16ch] text-[clamp(2rem,4.6vw,4.2rem)] leading-[0.98] tracking-[-0.02em]">Every sound on the coast, logged by hand</h1>
      <a class="self-start rounded-sm bg-accent px-5 py-3 font-semibold text-accent-ink" href="#order">Reserve a unit</a>
    </article>
    <figure class="col-span-6 overflow-hidden rounded-sm bg-surface lg:col-span-5 lg:row-span-2">
      <img class="h-full w-full object-cover" src="/img/recorder-macro.jpg" alt="Windshield and capsule of the field recorder" />
    </figure>
    <article class="col-span-2 rounded-sm bg-surface p-6">
      <p class="text-3xl">38 h</p>
      <p class="text-sm text-muted">Continuous recording on one charge.</p>
    </article>
    <article class="col-span-4 rounded-sm bg-surface p-6 lg:col-span-8">
      <blockquote class="text-sm text-muted">“It survived a week of salt spray.”</blockquote>
    </article>
  </div>
</section>`,
    motion: 'Panels enter with a 4px translate and 180ms stagger; disable under `prefers-reduced-motion`.',
    a11y: 'Grid order must match reading order at every breakpoint; never use `order` to rearrange semantically important blocks.',
    pitfalls: ['Eight equal panels become a dashboard', 'A mosaic with no specimen type still reads as a template']
  },
  {
    id: 'floating-monolith',
    name: 'Centred floating monolith over a depth field',
    summary:
      'One wide, low panel floats in the middle of the viewport over layered background bands. The headline sits inside the panel, left-aligned; a single action sits under it. Depth comes from the bands, not a gradient mesh.',
    bestFor: 'Developer tools, single-product companies, anyone who needs clarity above all.',
    why: 'There is only one object on screen. Centring a single panel is not the same as centring a text block beside an image.',
    structure: [
      'Background: 3 flat bands at different tints, separated by hard edges or very soft steps',
      'Monolith: `max-width: 1040px`, `margin-inline: auto`, `border: 1px solid`, radius 2px',
      'Inside: 3-row grid — label, headline, action row with a secondary link',
      'Optional: a thin index row above the monolith, right-aligned'
    ],
    html: `<section class="hero-monolith" aria-labelledby="hero-title">
  <div class="hero-monolith__bands" aria-hidden="true">
    <span></span><span></span><span></span>
  </div>

  <p class="hero-monolith__index">Release 3.4 — 14 December</p>

  <div class="hero-monolith__panel">
    <p class="hero-monolith__label">Query engine</p>
    <h1 id="hero-title">Every answer, with the query that produced it</h1>
    <div class="hero-monolith__actions">
      <a class="hero-monolith__cta" href="#start">Start free</a>
      <a class="hero-monolith__link" href="#docs">Read the docs</a>
    </div>
  </div>
</section>`,
    css: `${tokens}
.hero-monolith {
  position: relative; isolation: isolate;
  min-height: 100svh;
  display: grid; align-content: center; justify-items: center;
  gap: clamp(1rem, 2vw, 2rem);
  padding: clamp(1.5rem, 5vw, 4rem);
  overflow: hidden;
}
.hero-monolith__bands { position: absolute; inset: 0; z-index: -1; display: grid; grid-template-rows: 46% 22% 32%; }
.hero-monolith__bands span:nth-child(1) { background: var(--canvas); }
.hero-monolith__bands span:nth-child(2) { background: color-mix(in oklab, var(--surface) 70%, var(--canvas)); }
.hero-monolith__bands span:nth-child(3) { background: var(--surface); }
.hero-monolith__index { justify-self: end; margin: 0; font-size: 0.85rem; color: var(--muted); }
.hero-monolith__panel {
  width: min(100%, 1040px);
  display: grid; gap: clamp(1rem, 2vw, 1.6rem);
  padding: clamp(1.6rem, 4vw, 3.4rem);
  background: var(--canvas);
  border: 1px solid color-mix(in oklab, var(--ink) 16%, transparent);
  border-radius: 2px;
  box-shadow: 0 30px 60px -40px rgb(0 0 0 / 55%);
}
.hero-monolith__label { margin: 0; color: var(--accent); font-size: 0.9rem; }
.hero-monolith__panel h1 {
  margin: 0; font-family: var(--type-display);
  font-size: clamp(2.2rem, 5vw, 4.6rem); line-height: 0.96; letter-spacing: -0.025em;
  max-width: 24ch;
}
.hero-monolith__actions { display: flex; flex-wrap: wrap; align-items: center; gap: 1.2rem; }
.hero-monolith__cta { padding: 0.9rem 1.5rem; background: var(--accent); color: var(--accent-ink); text-decoration: none; font-weight: 600; border-radius: 2px; }
.hero-monolith__link { color: var(--ink); text-underline-offset: 4px; }
`,
    tailwind: `<section class="relative isolate grid min-h-[100svh] content-center justify-items-center gap-6 overflow-hidden bg-canvas p-6 text-ink">
  <p class="justify-self-end text-sm text-muted">Release 3.4 — 14 December</p>
  <div class="grid w-full max-w-[1040px] gap-5 rounded-sm border border-ink/15 bg-canvas p-10 shadow-[0_30px_60px_-40px_rgba(0,0,0,0.55)]">
    <p class="text-accent">Query engine</p>
    <h1 class="max-w-[24ch] text-[clamp(2.2rem,5vw,4.6rem)] leading-[0.96] tracking-[-0.025em]">Every answer, with the query that produced it</h1>
    <div class="flex flex-wrap items-center gap-5">
      <a href="#start" class="bg-accent px-6 py-3 font-semibold text-accent-ink">Start free</a>
      <a href="#docs" class="underline underline-offset-4">Read the docs</a>
    </div>
  </div>
</section>`,
    motion: 'No entrance animation on the panel; a 120ms border-colour change on hover is enough.',
    a11y: 'The panel is one landmark with one h1. Focus must be visible against the panel edge, not the page.',
    pitfalls: ['Rounding the panel to 24px and adding a gradient glow turns it into the generic "floating card"', 'Re-centring every word inside the panel']
  },
  {
    id: 'right-editorial-bleed',
    name: 'Right-aligned editorial with a left-bleed panorama',
    summary:
      'A panorama occupies the left 45% and bleeds off the left edge, top to bottom. The headline and standfirst sit right-aligned in the remaining space, with a rule and a byline underneath.',
    bestFor: 'Architecture, travel, hospitality, long-form journalism, cultural institutions.',
    why: 'The image is a full-height edge band, not a rectangle sitting in a grid cell beside the copy.',
    structure: [
      'Grid: `grid-template-columns: 45% 55%`; the image overflows `-8vw` to the left',
      'Copy block: `text-align: right`, headline 2-4 lines, standfirst max 42ch',
      'A hard rule above the byline row; action as a text link with an arrow, not a pill',
      'On mobile the panorama becomes a 40vh band above the copy, copy stays right-aligned'
    ],
    html: `<section class="hero-editorial" aria-labelledby="hero-title">
  <figure class="hero-editorial__bleed">
    <img src="/img/atrium.jpg" alt="Concrete atrium lit from a single skylight" width="1200" height="1600" />
  </figure>

  <div class="hero-editorial__copy">
    <p class="hero-editorial__kicker">Project 07 · Lisbon</p>
    <h1 id="hero-title">A civic building that keeps its own weather</h1>
    <p class="hero-editorial__standfirst">
      Four courtyards, one hundred and forty metres of shaded walkway, and a roof that opens
      when the building gets warmer than the street.
    </p>
    <div class="hero-editorial__foot">
      <span>Words — Ines Duarte</span>
      <a href="#project">Open the project →</a>
    </div>
  </div>
</section>`,
    css: `${tokens}
.hero-editorial {
  display: grid;
  grid-template-columns: 45% 55%;
  min-height: 100svh;
  align-items: stretch;
  overflow: hidden;
}
.hero-editorial__bleed { margin: 0; margin-left: -8vw; overflow: hidden; }
.hero-editorial__bleed img { width: calc(100% + 8vw); height: 100%; object-fit: cover; display: block; }
.hero-editorial__copy {
  display: flex; flex-direction: column; justify-content: center; gap: clamp(1rem, 2vw, 1.6rem);
  padding: clamp(1.5rem, 5vw, 4.5rem);
  text-align: right;
  align-items: flex-end;
}
.hero-editorial__kicker { margin: 0; color: var(--muted); font-size: 0.9rem; }
.hero-editorial__copy h1 {
  margin: 0; max-width: 16ch;
  font-family: var(--type-display);
  font-size: clamp(2.2rem, 5.4vw, 5.2rem); line-height: 0.94; letter-spacing: -0.03em;
}
.hero-editorial__standfirst { margin: 0; max-width: 42ch; color: var(--muted); line-height: 1.55; }
.hero-editorial__foot {
  display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 1.5rem;
  width: 100%; padding-top: 1rem;
  border-top: 1px solid color-mix(in oklab, var(--ink) 20%, transparent);
  font-size: 0.9rem;
}
.hero-editorial__foot a { color: var(--accent); text-decoration: none; }
@media (max-width: 900px) {
  .hero-editorial { grid-template-columns: 1fr; }
  .hero-editorial__bleed { margin: 0; height: 42svh; }
  .hero-editorial__bleed img { width: 100%; }
  .hero-editorial__copy { text-align: left; align-items: flex-start; }
  .hero-editorial__foot { justify-content: flex-start; }
}
`,
    tailwind: `<section class="grid min-h-[100svh] overflow-hidden bg-canvas text-ink lg:grid-cols-[45%_55%]">
  <figure class="-ml-[8vw] hidden overflow-hidden lg:block">
    <img class="h-full w-[calc(100%+8vw)] object-cover" src="/img/atrium.jpg" alt="Concrete atrium lit from a single skylight" />
  </figure>
  <div class="flex flex-col items-start justify-center gap-4 p-6 text-left lg:items-end lg:p-16 lg:text-right">
    <p class="text-sm text-muted">Project 07 · Lisbon</p>
    <h1 class="max-w-[16ch] text-[clamp(2.2rem,5.4vw,5.2rem)] leading-[0.94] tracking-[-0.03em]">A civic building that keeps its own weather</h1>
    <p class="max-w-[42ch] text-muted">Four courtyards, one hundred and forty metres of shaded walkway.</p>
    <div class="flex w-full flex-wrap justify-start gap-6 border-t border-ink/20 pt-4 text-sm lg:justify-end">
      <span>Words — Ines Duarte</span>
      <a class="text-accent" href="#project">Open the project →</a>
    </div>
  </div>
</section>`,
    motion: 'Image enters with a 12px clip reveal; the copy does not animate at all.',
    a11y: 'Right-aligned long text is harder to read — keep the standfirst under 45 characters per line and left-align it on mobile.',
    pitfalls: ['Right-aligning the standfirst to the full column width makes ragged lines', 'A stock photo of a building with no project name']
  },
  {
    id: 'diagonal-staircase',
    name: 'Stepped diagonal three-column staircase',
    summary:
      'Three columns of equal width step down the page at different heights, each holding one image and one caption. The headline sits above the first step, left-aligned, with a short standfirst under it.',
    bestFor: 'Portfolios, agencies with three service lines, exhibitions, seasonal campaigns.',
    why: 'The diagonal creates rhythm without a text column; the eye travels down the steps.',
    structure: [
      'Grid: `repeat(3, 1fr)` with `align-items: start`',
      'Each column gets `margin-top: var(--step)` of 0, 8vh, 16vh',
      'Headline block spans all columns above the steps, max 20ch',
      'Captions sit under each image with a rule, no card borders'
    ],
    html: `<section class="hero-stair" aria-labelledby="hero-title">
  <header class="hero-stair__head">
    <h1 id="hero-title">Three rooms, one workshop</h1>
    <p>Joinery, metalwork and upholstery under a single roof in Leith.</p>
  </header>

  <div class="hero-stair__steps">
    <article class="hero-stair__step">
      <img src="/img/room-joinery.jpg" alt="Timber bench with hand tools" width="800" height="1000" />
      <h2>Joinery</h2>
      <p>Bespoke frames, stairs and fitted furniture, drawn and cut on site.</p>
    </article>
    <article class="hero-stair__step">
      <img src="/img/room-metal.jpg" alt="Metal lathe under a work lamp" width="800" height="1000" />
      <h2>Metalwork</h2>
      <p>Brass, steel and bronze hardware cast in small batches.</p>
    </article>
    <article class="hero-stair__step">
      <img src="/img/room-upholstery.jpg" alt="Rolls of wool upholstery fabric" width="800" height="1000" />
      <h2>Upholstery</h2>
      <p>Traditional webbing and horsehair, or modern foam and linen.</p>
    </article>
  </div>
</section>`,
    css: `${tokens}
.hero-stair { padding: clamp(1.5rem, 5vw, 4rem) clamp(1rem, 4vw, 3rem) 0; }
.hero-stair__head { display: grid; gap: 0.9rem; margin-bottom: clamp(2rem, 6vw, 4rem); max-width: 46ch; }
.hero-stair__head h1 {
  margin: 0; font-family: var(--type-display);
  font-size: clamp(2.4rem, 6vw, 5.4rem); line-height: 0.92; letter-spacing: -0.03em;
}
.hero-stair__head p { margin: 0; color: var(--muted); max-width: 38ch; line-height: 1.5; }
.hero-stair__steps { display: grid; grid-template-columns: repeat(3, 1fr); gap: clamp(1rem, 2.5vw, 2rem); align-items: start; }
.hero-stair__step { display: grid; gap: 0.8rem; }
.hero-stair__step:nth-child(2) { margin-top: clamp(1.5rem, 8vw, 7rem); }
.hero-stair__step:nth-child(3) { margin-top: clamp(3rem, 16vw, 14rem); }
.hero-stair__step img { width: 100%; height: auto; aspect-ratio: 4 / 5; object-fit: cover; display: block; }
.hero-stair__step h2 { margin: 0.6rem 0 0; font-size: 1.05rem; font-weight: 600; }
.hero-stair__step p { margin: 0; color: var(--muted); font-size: 0.92rem; line-height: 1.5; }
@media (max-width: 760px) {
  .hero-stair__steps { grid-template-columns: 1fr; gap: 2.5rem; }
  .hero-stair__step:nth-child(n) { margin-top: 0; }
}
`,
    tailwind: `<section class="bg-canvas px-4 pb-0 pt-8 text-ink md:px-12">
  <header class="mb-10 grid max-w-[46ch] gap-3">
    <h1 class="text-[clamp(2.4rem,6vw,5.4rem)] leading-[0.92] tracking-[-0.03em]">Three rooms, one workshop</h1>
    <p class="max-w-[38ch] text-muted">Joinery, metalwork and upholstery under a single roof in Leith.</p>
  </header>
  <div class="grid items-start gap-6 md:grid-cols-3">
    <article class="grid gap-2"><img class="aspect-[4/5] w-full object-cover" src="/img/room-joinery.jpg" alt="Timber bench with hand tools" /><h2 class="mt-2 font-semibold">Joinery</h2><p class="text-sm text-muted">Bespoke frames and fitted furniture.</p></article>
    <article class="grid gap-2 md:mt-24"><img class="aspect-[4/5] w-full object-cover" src="/img/room-metal.jpg" alt="Metal lathe under a work lamp" /><h2 class="mt-2 font-semibold">Metalwork</h2><p class="text-sm text-muted">Brass, steel and bronze hardware.</p></article>
    <article class="grid gap-2 md:mt-52"><img class="aspect-[4/5] w-full object-cover" src="/img/room-upholstery.jpg" alt="Rolls of wool upholstery fabric" /><h2 class="mt-2 font-semibold">Upholstery</h2><p class="text-sm text-muted">Traditional webbing and horsehair.</p></article>
  </div>
</section>`,
    motion: 'No entrance animation; the steps are the motion. Add a 1px rule that draws on scroll only if you also ship the reduced-motion guard.',
    a11y: 'The staircase must not become a reading-order trap: DOM order is column order, which is also visual order left to right.',
    pitfalls: ['Deep steps on a short viewport push the third card below the fold — cap the offsets in vh', 'Three identical images in three identical frames is a card grid with extra spacing']
  },
  {
    id: 'index-first-directory',
    name: 'Index-first directory hero',
    summary:
      'The hero is a directory: a small headline at the top, then rows of work, products or places — each row a name, a category and a year, separated by hairlines that span the full width. Hovering a row reveals a thumbnail in a fixed corner.',
    bestFor: 'Studios with a body of work, archives, libraries, catalogues, agencies with many clients.',
    why: 'The page opens with content instead of a promise. There is no image column because images are revealed on interaction.',
    structure: [
      'Header: one-line headline at 40% width, right-aligned action',
      'Rows: `display: grid; grid-template-columns: 1fr auto auto` with a hairline between rows',
      'Hover/focus reveals a thumbnail in a fixed 320×220 panel at the bottom-right (progressive enhancement)',
      'Row hover moves the text 6px right and turns the year to the accent'
    ],
    html: `<section class="hero-index" aria-labelledby="hero-title">
  <header class="hero-index__head">
    <h1 id="hero-title">Selected work, 2019 — 2026</h1>
    <a href="#all">All 48 projects</a>
  </header>

  <ol class="hero-index__rows">
    <li><a href="#p1"><span class="hero-index__name">Saltmarsh Observatory</span><span class="hero-index__kind">Architecture</span><span class="hero-index__year">2026</span></a></li>
    <li><a href="#p2"><span class="hero-index__name">Kestrel Shipyard</span><span class="hero-index__kind">Identity</span><span class="hero-index__year">2025</span></a></li>
    <li><a href="#p3"><span class="hero-index__name">North Sea Field Notes</span><span class="hero-index__kind">Editorial</span><span class="hero-index__year">2025</span></a></li>
    <li><a href="#p4"><span class="hero-index__name">Low Tide Radio</span><span class="hero-index__kind">Web</span><span class="hero-index__year">2024</span></a></li>
  </ol>

  <div class="hero-index__preview" aria-hidden="true"><img src="/img/preview-01.jpg" alt="" width="320" height="220" /></div>
</section>`,
    css: `${tokens}
.hero-index { position: relative; padding: clamp(1.5rem, 5vw, 4rem) clamp(1rem, 4vw, 3rem) clamp(3rem, 8vw, 6rem); }
.hero-index__head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 1rem; margin-bottom: clamp(2rem, 5vw, 3.5rem); }
.hero-index__head h1 {
  margin: 0; max-width: 14ch;
  font-family: var(--type-display);
  font-size: clamp(1.8rem, 3.4vw, 3rem); line-height: 1; letter-spacing: -0.02em;
}
.hero-index__head a { color: var(--accent); text-decoration: none; font-size: 0.95rem; }
.hero-index__rows { margin: 0; padding: 0; list-style: none; border-top: 1px solid color-mix(in oklab, var(--ink) 18%, transparent); }
.hero-index__rows li { border-bottom: 1px solid color-mix(in oklab, var(--ink) 18%, transparent); }
.hero-index__rows a {
  display: grid; grid-template-columns: 1fr minmax(80px, 140px) 60px;
  align-items: baseline; gap: 1rem;
  padding: clamp(0.9rem, 1.8vw, 1.35rem) 0;
  color: var(--ink); text-decoration: none;
  transition: transform 140ms ease;
}
.hero-index__rows a:hover, .hero-index__rows a:focus-visible { transform: translateX(6px); }
.hero-index__rows a:hover .hero-index__year { color: var(--accent); }
.hero-index__name { font-size: clamp(1.1rem, 2vw, 1.6rem); }
.hero-index__kind, .hero-index__year { color: var(--muted); font-size: 0.9rem; text-align: right; }
.hero-index__preview {
  position: fixed; right: clamp(1rem, 3vw, 2.5rem); bottom: clamp(1rem, 3vw, 2.5rem);
  width: 320px; height: 220px; overflow: hidden; border-radius: 2px;
  opacity: 0; transform: translateY(8px); transition: opacity 160ms ease, transform 160ms ease;
  pointer-events: none;
}
.hero-index:hover .hero-index__preview { opacity: 1; transform: none; }
.hero-index__preview img { width: 100%; height: 100%; object-fit: cover; }
@media (max-width: 720px) {
  .hero-index__rows a { grid-template-columns: 1fr 70px; }
  .hero-index__kind { display: none; }
  .hero-index__preview { display: none; }
}
`,
    tailwind: `<section class="relative px-4 py-10 text-ink md:px-12 md:py-16">
  <header class="mb-10 flex flex-wrap items-baseline justify-between gap-4">
    <h1 class="max-w-[14ch] text-[clamp(1.8rem,3.4vw,3rem)] leading-none tracking-[-0.02em]">Selected work, 2019 — 2026</h1>
    <a class="text-sm text-accent" href="#all">All 48 projects</a>
  </header>
  <ol class="border-t border-ink/20">
    <li class="border-b border-ink/20"><a class="grid grid-cols-[1fr_70px] items-baseline gap-4 py-4 transition-transform hover:translate-x-1.5 md:grid-cols-[1fr_140px_60px]" href="#p1"><span class="text-lg md:text-2xl">Saltmarsh Observatory</span><span class="hidden text-right text-sm text-muted md:block">Architecture</span><span class="text-right text-sm text-muted">2026</span></a></li>
    <li class="border-b border-ink/20"><a class="grid grid-cols-[1fr_70px] items-baseline gap-4 py-4 transition-transform hover:translate-x-1.5 md:grid-cols-[1fr_140px_60px]" href="#p2"><span class="text-lg md:text-2xl">Kestrel Shipyard</span><span class="hidden text-right text-sm text-muted md:block">Identity</span><span class="text-right text-sm text-muted">2025</span></a></li>
  </ol>
</section>`,
    motion: 'Row hover is 140ms transform. The preview image preloads on first hover, never on page load.',
    a11y: 'Every row is a real link with an accessible name; the preview is decorative and `aria-hidden`; focus-visible must show the same state as hover.',
    pitfalls: ['A directory of twelve rows becomes a wall — cap at six and link to the rest', 'Preview panel covering the row the user is reading']
  },
  {
    id: 'horizontal-accordion',
    name: 'Full-width horizontal accordion bands',
    summary:
      'Four to six full-height bands stand side by side. One is expanded and carries the headline, standfirst and action; the others are narrow, showing only a vertical label and an image sliver. Clicking or focusing a band expands it.',
    bestFor: 'Events, festival programmes, multi-service studios, product lines.',
    why: 'The whole hero is one interactive object, so no second column exists. The bands themselves teach that the page moves sideways.',
    structure: [
      'Flex container at `min-height: 100svh`; each band `flex: 1 1 0` with `flex-grow: 6` on the active band',
      'Active band: headline, standfirst, action. Inactive: `writing-mode: vertical-rl` label + image',
      'Transition on `flex-grow` only (240ms), never on width and height together',
      'Keyboard: each band header is a button, `aria-expanded`, arrow keys move between bands'
    ],
    html: `<section class="hero-bands" aria-label="Programme">
  <div class="hero-bands__row">
    <article class="hero-bands__band is-active">
      <button class="hero-bands__toggle" aria-expanded="true">Shipyard Sessions</button>
      <div class="hero-bands__body">
        <p class="hero-bands__meta">Fri 19 — Sun 21 June · Leith</p>
        <h1>Three nights of shipyard sound</h1>
        <a class="hero-bands__cta" href="#tickets">Tickets</a>
      </div>
    </article>
    <article class="hero-bands__band">
      <button class="hero-bands__toggle" aria-expanded="false">Tide Tables</button>
      <img src="/img/band-tide.jpg" alt="" width="600" height="900" />
    </article>
    <article class="hero-bands__band">
      <button class="hero-bands__toggle" aria-expanded="false">Night Ferry</button>
      <img src="/img/band-ferry.jpg" alt="" width="600" height="900" />
    </article>
    <article class="hero-bands__band">
      <button class="hero-bands__toggle" aria-expanded="false">Salt Air</button>
      <img src="/img/band-salt.jpg" alt="" width="600" height="900" />
    </article>
  </div>
</section>`,
    css: `${tokens}
.hero-bands { padding: clamp(0.75rem, 2vw, 1.25rem); }
.hero-bands__row { display: flex; gap: clamp(0.4rem, 1vw, 0.75rem); min-height: max(560px, 88svh); }
.hero-bands__band {
  position: relative; flex: 1 1 0; min-width: 0;
  display: flex; flex-direction: column; justify-content: space-between;
  background: var(--surface); border-radius: 2px; overflow: hidden;
  transition: flex-grow 240ms ease;
}
.hero-bands__band.is-active { flex-grow: 6; background: var(--canvas); border: 1px solid color-mix(in oklab, var(--ink) 16%, transparent); }
.hero-bands__band img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0.55; }
.hero-bands__toggle {
  position: relative; z-index: 1;
  padding: 1.1rem 0.8rem; border: 0; background: none; cursor: pointer;
  color: var(--ink); font: inherit; letter-spacing: 0.02em;
  writing-mode: vertical-rl; text-orientation: mixed;
  align-self: flex-start;
}
.hero-bands__band.is-active .hero-bands__toggle { writing-mode: horizontal-tb; padding: 1.4rem clamp(1rem, 2vw, 2rem) 0; }
.hero-bands__body { position: relative; z-index: 1; display: grid; gap: 1rem; padding: clamp(1rem, 3vw, 2.4rem); }
.hero-bands__body h1 {
  margin: 0; max-width: 14ch;
  font-family: var(--type-display);
  font-size: clamp(2rem, 4.4vw, 4rem); line-height: 0.95; letter-spacing: -0.03em;
}
.hero-bands__meta { margin: 0; color: var(--muted); font-size: 0.9rem; }
.hero-bands__cta { justify-self: start; padding: 0.8rem 1.4rem; background: var(--accent); color: var(--accent-ink); text-decoration: none; font-weight: 600; border-radius: 2px; }
@media (max-width: 820px) {
  .hero-bands__row { flex-direction: column; min-height: 0; }
  .hero-bands__band { min-height: 11rem; }
  .hero-bands__band.is-active { min-height: 26rem; }
  .hero-bands__toggle { writing-mode: horizontal-tb; }
}
@media (prefers-reduced-motion: reduce) { .hero-bands__band { transition: none; } }
`,
    tailwind: `<section class="bg-canvas p-2 text-ink md:p-5">
  <div class="flex min-h-[88svh] flex-col gap-2 md:flex-row">
    <article class="flex min-h-[26rem] grow-[6] flex-col justify-between overflow-hidden rounded-sm border border-ink/15 bg-canvas md:min-h-0">
      <button class="px-4 pt-5 text-left" aria-expanded="true">Shipyard Sessions</button>
      <div class="grid gap-4 p-5"><p class="text-sm text-muted">Fri 19 — Sun 21 June · Leith</p><h1 class="max-w-[14ch] text-[clamp(2rem,4.4vw,4rem)] leading-[0.95] tracking-[-0.03em]">Three nights of shipyard sound</h1><a class="justify-self-start rounded-sm bg-accent px-5 py-3 font-semibold text-accent-ink" href="#tickets">Tickets</a></div>
    </article>
    <article class="relative min-h-[11rem] grow overflow-hidden rounded-sm bg-surface md:min-h-0"><img class="absolute inset-0 h-full w-full object-cover opacity-55" src="/img/band-tide.jpg" alt="" /><button class="relative z-10 p-4 [writing-mode:vertical-rl]">Tide Tables</button></article>
  </div>
</section>`,
    motion: 'Only `flex-grow` transitions; the image opacity never animates. Respect reduced motion.',
    a11y: 'Bands are buttons with `aria-expanded`; the panel content follows the button in DOM order; arrow keys move focus; the collapsed bands keep their images `alt=""` because the label already names them.',
    pitfalls: ['Animating width/height causes layout thrash on low-end phones', 'Four bands of equal width with no active state is just a card row turned sideways']
  }
];

export const HERO_IDS = HERO_ARCHITECTURES.map((h) => h.id);

function hashString(text) {
  let h = 2166136261;
  for (let i = 0; i < String(text).length; i += 1) {
    h ^= String(text).charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Deterministic pick: pass `id` to choose exactly, `index` 0-7, or `seed`. */
export function pickHero({ id, index, seed = 'unslopme' } = {}) {
  if (id) {
    const found = HERO_ARCHITECTURES.find((h) => h.id === id);
    if (found) return found;
    throw new Error(`Unknown hero id "${id}". Known: ${HERO_IDS.join(', ')}`);
  }
  if (Number.isInteger(index)) {
    return HERO_ARCHITECTURES[((index % HERO_ARCHITECTURES.length) + HERO_ARCHITECTURES.length) % HERO_ARCHITECTURES.length];
  }
  return HERO_ARCHITECTURES[hashString(seed) % HERO_ARCHITECTURES.length];
}

/** Compact list for tools, resources and docs. */
export function listHeroes() {
  return HERO_ARCHITECTURES.map((h, i) => ({ index: i, id: h.id, name: h.name, summary: h.summary, bestFor: h.bestFor }));
}

/** Markdown table of all eight architectures. */
export function heroesMarkdown() {
  const rows = HERO_ARCHITECTURES.map((h, i) => `| ${i + 1} | **${h.name}** | \`${h.id}\` | ${h.bestFor} |`);
  return ['| # | Architecture | id | Best for |', '| --- | --- | --- | --- |', ...rows].join('\n');
}

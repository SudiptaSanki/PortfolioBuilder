# UnslopMe rules reference

Version 1.4.0. This file is generated from the live ruleset with `npm run build:rules-doc`, so every weight, fix, and starter below matches what the auditor enforces.

## Scoring

Every audit starts at 100 and subtracts a weighted penalty per finding. A single hit costs 60% of the indicator weight; each additional hit adds 18% up to a 150% cap. The score never falls below 0.

| Score | Grade | Meaning |
| - | - | - |
| 97 to 100 | A+ | Ship it |
| 93 to 96 | A | Strong, with small refinements |
| 85 to 92 | B | Passes the default threshold |
| 75 to 84 | C | Needs a design pass |
| 60 to 74 | D | Several defaults are driving the page |
| 0 to 59 | F | Rebuild the direction, not the details |

The default pass mark is 85. A project passes when its score is at or above the threshold. Set a different mark with `--threshold` or `.unslopme.json`.

## The 20 AI-slop indicators

### purple-indigo-gradient

**Purple or indigo gradient as the default brand** · color · high · weight 10

Purple-to-indigo gradients are the single most recognisable generated-interface default. They appear as hero washes, button fills, icon tiles, and gradient text without any relation to the product.

Pick one deliberate accent and two supporting neutrals from a documented harmony. Keep the gradient out of the brand unless a real product reason exists. Run `unslopme palette` for a 60-30-10 system built from a different hue family.

Detector: CSS gradient declarations whose stops fall in the purple, indigo, violet, or fuchsia band, gradient utilities such as `from-indigo-500 to-purple-600`, and purple background utilities.

Score impact: 10 points at a single hit, up to 15 points for repeated hits.

### pure-black-canvas

**Pure #000000 canvas** · color · medium · weight 6

Pure black is a screen value, not a surface. It kills shadow depth, flattens photography, and reads as an unstyled default rather than a decision.

Use an off-black with a cast that belongs to the palette, such as #0B0F14, #101418, or #0D1117, and keep pure black for text on light surfaces only.

Detector: Background declarations and background utilities that resolve to `#000000` or within 8 points of it. Text colours are ignored.

Score impact: 6 points at a single hit, up to 9 points for repeated hits.

### warm-cream-canvas

**Warm cream or bone canvas as the default** · color · medium · weight 6

Warm cream (#FAF6EE, #F7F3EC, #FBF7F0) has become the second automatic default. It makes every site feel like the same ceramics studio and removes any temperature decision from the palette.

Choose a canvas with an actual temperature story: a cool mist, a tinted paper, an ink wash. If the product is warm, keep warmth in one accent instead of the whole page background.

Detector: Background declarations and utilities in the `#FAF6EE` family or any warm near-white with hue 18 to 62 and lightness above 84. Cream used as ink is ignored.

Score impact: 6 points at a single hit, up to 9 points for repeated hits.

### gradient-text-headline

**Gradient-clipped headline text** · color · medium · weight 4

Clipping a gradient into headline text is a decoration that hides weak typography. It also breaks selection, print, high-contrast mode, and screen-reader-friendly contrast.

Set the headline in one solid ink colour with real scale and tracking decisions. If a colour shift is needed, change the word, not the fill.

Detector: `background-clip: text` or `-webkit-background-clip: text` paired with a gradient, and `bg-clip-text` plus gradient utilities.

Score impact: 4 points at a single hit, up to 6 points for repeated hits.

### washed-out-opacity

**Washed-out translucent fills and text** · color · low · weight 3

Layering rgba(255,255,255,0.05) fills, /10 borders, and 60% text everywhere produces a low-contrast haze. It looks like depth but reads as indecision.

Use solid colour roles with real contrast steps: canvas, surface, raised surface, muted ink. Keep translucency for overlays that actually sit over media.

Detector: Three or more background, border, or shadow declarations below 14% alpha, or the matching `/5` and `/10` utilities.

Score impact: 3 points at a single hit, up to 4.5 points for repeated hits.

### split-hero

**Two-column split hero (copy left, image right)** · layout · high · weight 8

The split hero is the default generated opener: a headline and button on the left, a screenshot or abstract render on the right, repeated on every page of a site.

Choose one of the eight non-split architectures in `unslopme hero`: a full-bleed stage, a top-band filmstrip, a bento mosaic, a monolith, a flipped editorial, a staircase, a directory index, or accordion bands.

Detector: A header or hero-classed section with a two-column grid or a 45 to 55% flex column, plus an `img`, `picture`, `video`, or `canvas` inside it.

Score impact: 8 points at a single hit, up to 12 points for repeated hits.

### uniform-card-grid

**Uniform three-card grid with picture above text** · layout · high · weight 8

Three identical cards, each with an image or icon on top and a heading and sentence below, is the most repeated content block in generated pages. It flattens real hierarchy into a grid of equals.

Break the set: vary card size and span in a bento, turn one into a wide proof row, replace one with a quote or a stat, or use an asymmetric two-column rhythm with different content types.

Detector: Three or more cards with the same class signature where the media element comes before the heading or paragraph, or a three-column grid rule tied to card selectors.

Score impact: 8 points at a single hit, up to 12 points for repeated hits.

### pill-badge-eyebrow

**Pills, badges, and eyebrows above every heading** · layout · medium · weight 6

A rounded pill announces each section, often with a dot and a short uppercase label, followed by an eyebrow line above the heading. The page spends its emphasis on labels instead of content.

Keep one label at most, and only where it carries information (status, category, version). Let headings and spacing create hierarchy instead of decorative capsules.

Detector: Two or more pill, badge, chip, tag, eyebrow, kicker, or overline elements before a heading, including the rounded-full plus small-text utility combination.

Score impact: 6 points at a single hit, up to 9 points for repeated hits.

### bordered-container

**Every block wrapped in a bordered container** · layout · medium · weight 4

A 1px border plus radius plus shadow on every card, list row, and section is decorative chrome. It forces the eye to classify boxes instead of reading content.

Group with whitespace, alignment, and scale. Reserve containers and borders for content that genuinely needs containment, such as inputs, tables, or nested navigation.

Detector: Three or more selectors or elements that combine a 1px solid border, a radius, and a fill.

Score impact: 4 points at a single hit, up to 6 points for repeated hits.

### divider-overuse

**Hairline dividers between everything** · layout · low · weight 3

Rules between every row, section, and sidebar item turn a page into a spreadsheet of unrelated strips. Spacing already separates content more quietly.

Delete most dividers and use 24 to 64px of vertical rhythm instead. Keep a rule only where the boundary carries meaning, such as between a table header and its rows.

Detector: Three or more `<hr>` elements, `divide-x` or `divide-y` containers, or 1px top and bottom border rules.

Score impact: 3 points at a single hit, up to 4.5 points for repeated hits.

### section-numbering

**Reflexive 01 / 02 / 03 section numbers** · layout · low · weight 3

Numbering every section (01, 02, 03) adds a layer of fake editorial structure. It is only useful when the sequence itself matters, such as steps in a process.

Remove section numbers unless the page is genuinely ordered. Name sections with real words, and put proof in the section instead of a numeral.

Detector: Two or more headings or index labels that start with 01, 02, 03 and friends.

Score impact: 3 points at a single hit, up to 4.5 points for repeated hits.

### ai-default-fonts

**The same AI-default typefaces** · type · high · weight 9

Inter, Geist, Space Grotesk, Instrument Serif, and the same two mono families appear in a large share of generated interfaces. The type choice carries no product meaning and signals template fatigue immediately.

Pick a family with a point of view and pair it deliberately: a Swiss grotesque (Switzer, ABC Diatype), a warm grotesque (PP Mori, Aeonik), an expressive grotesque (Apfel Grotezk, Familjen Grotesk), or a technical mono (IBM Plex Mono, Commit Mono, Departure Mono).

Detector: `font-family` declarations, `--font-*` variables, Google Fonts links, and `next/font` imports that name one of the default families.

Score impact: 9 points at a single hit, up to 13.5 points for repeated hits.

### italic-display

**Italic display words as instant taste** · type · medium · weight 5

Italicising one word per headline, or a whole serif display line, is used as a shortcut for editorial personality. It usually fights the typeface and the reading order.

Choose a typeface that carries the voice on its own. If emphasis is needed, use weight, size, or colour, and reserve italics for real titles and quotations.

Detector: Two or more `<em>` or `<i>` elements inside headings, or italic styles applied to display selectors.

Score impact: 5 points at a single hit, up to 7.5 points for repeated hits.

### negative-kerning

**Crushed negative tracking on display type** · type · medium · weight 5

Applying -0.04em to -0.08em tracking to every headline regardless of typeface is a fixed formula. It closes counters, harms legibility at small sizes, and looks identical across unrelated sites.

Set tracking per typeface and size. Large display sizes usually need -0.01em to -0.02em at most; body text should stay near 0; small caps labels need positive tracking.

Detector: `letter-spacing` at or below -0.02em, negative pixel tracking, `tracking-tighter`, and arbitrary negative tracking utilities.

Score impact: 5 points at a single hit, up to 7.5 points for repeated hits.

### mono-overuse

**Monospace labels on non-technical content** · type · low · weight 3

Mono type is useful for code, versions, and technical metadata. Using it for every small label, number, and nav item signals a developer portfolio template rather than a product.

Reserve mono for values that need mechanical alignment. Set labels in the sans family with a real weight and size instead.

Detector: Four or more monospace font declarations or `font-mono` utilities outside code, pre, kbd, and editor contexts.

Score impact: 3 points at a single hit, up to 4.5 points for repeated hits.

### all-caps-tracked-label

**ALL CAPS tracked-out micro-labels** · type · low · weight 3

Uppercase 11px labels with 0.14em tracking above every block are a texture, not a hierarchy. They are hard to read and they multiply with every new section.

Use sentence case at a readable size. If a label must be uppercase, keep it to one per page and add positive tracking only for short labels.

Detector: Two or more uppercase rules with letter spacing at 0.08em or more, and the uppercase plus tracking-widest utility pair.

Score impact: 3 points at a single hit, up to 4.5 points for repeated hits.

### glassmorphism

**Generic glassmorphism panels** · texture · medium · weight 4

Backdrop blur over a translucent fill with a light border is the default "premium" card. It reduces text contrast, costs compositing time, and says nothing about the product.

Use an opaque surface with a deliberate elevation step, or reserve glass for one element that actually overlaps media. If glass stays, raise the ink contrast and test it over bright images.

Detector: `backdrop-filter: blur` declarations and `backdrop-blur` utilities, with or without a translucent fill.

Score impact: 4 points at a single hit, up to 6 points for repeated hits.

### blob-cliche

**Organic blobs and morphing shapes** · texture · medium · weight 4

Layered gradient blobs, percentage border-radius shapes, and soft blurred circles are used as placeholder composition. They avoid the real work of choosing or creating an image.

Replace blobs with one real image, a type-led composition, a diagram that explains the product, or a generated pattern with a rule. Keep shape language consistent with the brand geometry.

Detector: Percentage border-radius quartets such as `42% 58% 61% 39% / 45% 41% 59% 55%`, blob-named elements, and decorative blob SVGs.

Score impact: 4 points at a single hit, up to 6 points for repeated hits.

### emoji-labels

**Emoji as interface labels** · copy · low · weight 3

Rocket, sparkle, and target emoji in headings, buttons, and feature cards are used as personality substitutes. They render differently per platform and read as filler.

Remove emoji from interface copy. If an icon is needed, use one icon set at a consistent stroke and size, and give it a text label.

Detector: Emoji inside headings, buttons, links, or short labels. Decorative images and paragraphs are ignored.

Score impact: 3 points at a single hit, up to 4.5 points for repeated hits.

### placeholder-copy

**Placeholder copy and lorem ipsum** · copy · medium · weight 3

Lorem ipsum, "your headline here", and generic filler prove the page was never written. They destroy trust faster than any visual flaw.

Write the real headline and one real supporting sentence. If the content is unknown, write a specific hypothesis instead of placeholder text.

Detector: Lorem ipsum, "your headline here", "insert ... here", and similar placeholder patterns in visible copy or metadata.

Score impact: 3 points at a single hit, up to 4.5 points for repeated hits.

## Colour systems

Every palette is built as **60% dominant, 30% secondary, 10% accent**, with explicit ink, muted, surface, raised, on-accent, and border roles. The generator is deterministic: the same seed, harmony, and mode always produce the same colours.

### Harmonies

| id | Name | Use |
| - | - | - |
| `monochromatic` | Monochromatic | One hue carried by lightness and saturation steps. Calm, but needs a strong accent for actions. |
| `analogous` | Analogous | Neighbouring hues on the wheel. Cohesive and quiet, with a small temperature shift for the accent. |
| `complementary` | Complementary | The seed hue with its opposite. Maximum action contrast from the smallest area. |
| `split-complementary` | Split complementary | The opposite hue split into two neighbours. Contrast without the full vibration of a complement. |
| `triadic` | Triadic | Three evenly spaced hues. Playful and distinctive when two of the three stay quiet. |
| `tetradic` | Tetradic (square) | Two complementary pairs. Rich and graphic, but requires a strict 60-30-10 discipline. |
| `brutalist` | Brutalist | Flat saturated colour on off-black and paper, hard edges, no gradients, no shadows. |

### Curated palettes

| id | Name | Mode | 60-30-10 |
| - | - | - | - |
| `obsidian-teal` | Obsidian Teal | dark | `#131b1a` / `#28465d` / `#ed59ae` |
| `cobalt-frost` | Cobalt Frost | dark | `#13151b` / `#27385e` / `#5787f0` |
| `emerald-graphite` | Emerald Graphite | dark | `#131b18` / `#26535e` / `#f04dcf` |
| `cyan-carbon` | Cyan Carbon | dark | `#121a1c` / `#245861` / `#f3593f` |
| `crimson-slate` | Crimson Slate | dark | `#1b1315` / `#5c3929` / `#41e775` |
| `acid-charcoal` | Acid Charcoal | dark | `#181b13` / `#285c56` / `#eb6475` |
| `arctic-paper` | Arctic Paper | light | `#f7f8f8` / `#d8e2e8` / `#107f3b` |
| `signal-clay` | Signal Clay | light | `#f7f7f8` / `#eaddd7` / `#0b75ad` |

Example, generated from the **Obsidian Teal** preset:

```css
:root {
  --u-canvas: #131b1a;
  --u-secondary: #28465d;
  --u-accent: #ed59ae;
  --u-ink: #f3f6f6;
  --u-muted: #9eb3b0;
  --u-surface: #1d2b29;
  --u-raised: #263b38;
  --u-on-accent: #0b0d11;
  --u-border: #354644;
  /* 60-30-10: dominant canvas 60%, secondary 30%, accent 10% */
}
```

Every curated palette clears WCAG AA on ink, muted ink, accent, on-accent, surface, and secondary pairs.

### Contrast

`checkContrast(foreground, background, { level, large })` returns the ratio plus `aa` and `aaa` flags. Normal text needs 4.5:1 for AA and 7:1 for AAA. Large text needs 3:1 and 4.5:1. `ensureContrast` walks lightness until a pair clears a target and reports whether it changed the colour.

## Hero architectures

The split hero (copy left, image right) is the default this set exists to replace. Each starter below is self-contained HTML and CSS with no dependencies, `--u-*` palette variables, and reduced-motion handling where it animates.

| id | Name | Idea | Layout |
| - | - | - | - |
| `full-bleed-stage` | Full-bleed stage with bottom bar | The whole viewport is the composition; the words sit in a bar at its foot. | single full-viewport layer plus a bottom bar |
| `top-band-filmstrip` | Oversized top band over a filmstrip | Type takes the top of the page; a strip of real work runs underneath. | two stacked bands: type, then a horizontal strip |
| `bento-mosaic` | Asymmetric bento mosaic | One lead tile carries the promise; the rest prove it at different sizes. | CSS grid with named areas and mixed spans |
| `floating-monolith` | Centered floating monolith | One narrow slab of type, floating on a quiet field. | centered column on a full-bleed field |
| `editorial-panorama` | Flipped editorial with a left-bleed panorama | Type sits right; a real panorama bleeds off the left edge. | absolute panorama plus right-aligned copy column |
| `diagonal-staircase` | Stepped diagonal staircase | Three columns step down the page like a staircase. | three columns with descending vertical offsets |
| `index-directory` | Index-first directory hero | The first screen is a living index of what the company does. | intro block plus a full-width row list |
| `accordion-bands` | Full-width horizontal accordion bands | The whole hero is four bands; the active one opens and the others wait. | flex row of four bands, one expanded |

Get a starter with `unslopme hero --pick <id>` or `heroStarter(id)` from the library.

## Copy humanizer

The humanizer reads prose, flags the tells, and applies only the rewrites that cannot change meaning.

| id | Rule | Looks like | Fix |
| - | - | - | - |
| `forced-triad` | Forced three-item list | Three parallel items joined by a comma and "and" is the default cadence of generated copy. It sounds balanced and says little. | Keep the single strongest item, or split the three into two concrete sentences. |
| `em-dash-crutch` | Em-dash crutch | Repeated em dashes used as a pause, a reveal, or a substitute for sentence structure. Two or more in one sentence is the tell. | Replace the dash with a colon, a comma, or a full stop and a new sentence. |
| `inflated-lexicon` | Inflated vocabulary | Words such as "delve", "testament", "tapestry", "elevate", and "seamless" make simple claims sound significant. They are the strongest prose tell after the em dash. | Replace each inflated word with the plain word a person would say out loud. |
| `wordy-phrase` | Wordy filler phrase | Phrases that add syllables without adding meaning: "in order to", "due to the fact that", "it is important to note that". | Cut the phrase or use the short form in the table. |
| `call-center-filler` | Call-centre and landing-page filler | Phrases such as "look no further", "we are excited to announce", and "take it to the next level" are borrowed from advertising templates and carry no information. | Delete the phrase and lead with the specific claim, number, or action it was standing in for. |
| `not-just-construction` | "Not just X, it is Y" construction | The contrast sentence is a formula: name a category, deny it, reveal a grander category. It delays the point by a full clause. | State Y directly, then support it with one concrete fact. |
| `dramatic-period-headline` | Period at the end of a short headline | A full stop after a three-word headline is used to make a slogan sound final. It reads as a template and adds nothing. | Drop the full stop. Let the size and spacing end the line. |

Safe rewrites cover inflated vocabulary, wordy phrases, and em-dash crutches. Triads, filler phrases, and the not-just construction get a line-level suggestion instead, because the right rewrite depends on the claim.

## Security and privacy

Ten checks that cost money when they are missing. Each one answers **fail**,
**pass** or **not applicable**: a static marketing page has no SMS endpoint to
throttle, and the report says so rather than showing a green tick. Run them on
their own with `unslopme audit --security <path>`, or as part of every audit.

| # | id | Check | Severity |
| - | - | - | - |
| 1 | `missing-privacy-policy` | No privacy policy where data is collected | high |
| 2 | `frontend-api-key-leak` | Provider key exposed in front-end code | critical |
| 3 | `third-party-font-cdn` | Fonts loaded from a third-party CDN | medium |
| 4 | `sms-missing-consent` | Phone field without SMS consent language | high |
| 5 | `supabase-open-rls` | Supabase client with no row-level security | high |
| 6 | `coppa-age-gate` | Children's product with no age gate | high |
| 7 | `unthrottled-auth-sms` | OTP or SMS endpoint with no rate limit | high |
| 8 | `missing-spend-cap-hint` | Deploy config with no spending cap or DDoS note | low |
| 9 | `biometric-consent` | Camera or face scan with no written consent | high |
| 10 | `chatbot-policy-disclaimer` | AI chat widget with no policy disclaimer | medium |

### 1. missing-privacy-policy

**No privacy policy where data is collected** · Privacy notice · high · weight 9

The interface collects an email, a password, a phone number or a payment, or it loads analytics, and no privacy policy is reachable from it. The policy is the one page a regulator asks for first.

Surface: Any page with a form, an account, analytics or a payment link.

Exposure: CCPA and CPRA statutory damages run to $2,500 per violation, and a settlement has been priced per download.

Fix: Publish a privacy policy page and link it in the footer of every page and beside every form. Name what is collected, why, who it is shared with, how long it is kept, and how a person asks for deletion.

### 2. frontend-api-key-leak

**Provider key exposed in front-end code** · Secrets · critical · weight 12

A provider key — Gemini, OpenAI, Stripe, GitHub, Slack, AWS, or a private key block — appears in code that ships to the browser, or a secret is read through a public environment prefix such as NEXT_PUBLIC_ or VITE_.

Surface: Markup, components, styles and scripts that ship to the browser.

Exposure: A leaked key is billed to the owner within minutes, and every key in a public bundle is public.

Fix: Move the call behind a server route and keep the key in a server-only environment variable. Revoke the exposed key now, then restrict the new one to the server IPs or an HTTP referrer where the provider allows it.

### 3. third-party-font-cdn

**Fonts loaded from a third-party CDN** · Third-party requests · medium · weight 5

A `<link>` or `@import` pulls fonts from fonts.googleapis.com, fonts.gstatic.com, Adobe Fonts or another third-party host. Every visitor’s IP address and user agent leaves your domain before the page renders.

Surface: Any document or stylesheet that loads a web font.

Exposure: A German court held that shipping a visitor’s IP address to Google Fonts without consent is unlawful; damages letters followed.

Fix: Download the WOFF2 files you use, subset them to the characters you need, serve them from your own domain with `font-display: swap` and a long cache header, and remove the third-party `<link>`.

### 4. sms-missing-consent

**Phone field without SMS consent language** · Messaging consent · high · weight 8

A phone field, an OTP form or an SMS opt-in collects a number and there is no explicit consent disclosure: what will be sent, how often, that message and data rates apply, and how to stop.

Surface: Any form with a phone or SMS field.

Exposure: TCPA damages run from $500 to $1,500 per text, per person, and are recoverable by a class.

Fix: Add an unchecked consent checkbox with the full disclosure — “I agree to receive recurring automated text messages from <brand> at the number provided. Consent is not a condition of purchase. Message and data rates may apply. Reply STOP to opt out, HELP for help.” — and keep a timestamped record of each opt-in.

### 5. supabase-open-rls

**Supabase client with no row-level security** · Data access · high · weight 9

The client queries Supabase, but nothing in the project enables row-level security or creates a policy. The anon key is public by design, so the database is only as private as its policies.

Surface: A project that talks to Supabase from the browser.

Exposure: An anon key plus a table without RLS policy is a public read/write API for every row, and CCPA treats the leak as a breach.

Fix: Run `alter table <name> enable row level security;` on every table, add a policy per operation scoped to `auth.uid()`, keep the service-role key on the server only, and check each table with the anon key before shipping.

### 6. coppa-age-gate

**Children's product with no age gate** · Children’s data · high · weight 8

The page is written for children — kids, classroom, under 13, bedtime stories — and it collects data with no age gate, no parental consent and no notice about what is collected from a child.

Surface: A product written for children, families, classrooms or games.

Exposure: COPPA penalties run to $51,744 per violation, per child, per day.

Fix: Ask for a birth year before collecting anything, block the flow under 13, and for the under-13 path collect verifiable parental consent plus a guardian email. Keep the child’s data minimal and never serve behavioural ads.

### 7. unthrottled-auth-sms

**OTP or SMS endpoint with no rate limit** · Endpoint abuse · high · weight 9

The project defines its own route for sending or verifying codes, and nothing in it limits how often a single number, IP or session can call it.

Surface: A server route that sends an OTP or an SMS, or that verifies a code.

Exposure: SMS pumping turns an unthrottled code endpoint into a five-figure bill in an afternoon.

Fix: Rate limit per phone number, per IP and per session with a short window (for example 5 sends per hour, 10 verifies per 10 minutes), return 429 with a retry-after, require a server-side challenge before dispatch, and alert on a spend spike.

### 8. missing-spend-cap-hint

**Deploy config with no spending cap or DDoS note** · Cloud spend · low · weight 3

The project carries a deploy config, and nothing in the repository records a budget, a usage cap, a concurrency limit, rate limiting or a WAF. This one is a reminder rather than a defect: the control usually lives in the provider dashboard, not in the repository.

Surface: A project that ships with a hosting or serverless config.

Exposure: A traffic spike or a scraping loop on metered functions is billed to the owner with no ceiling.

Fix: Set a hard spending limit and an alert in the host’s billing settings, cap function concurrency and max duration, put the CDN or WAF in front of the API, and write the chosen limits into the deploy config so the next person can see them.

### 9. biometric-consent

**Camera or face scan with no written consent** · Biometrics · high · weight 7

The interface starts a camera for a face scan, facial landmarks or biometric matching, and there is no consent notice, no retention statement and no written release.

Surface: A flow that opens the camera for a face scan, identity check or gesture control.

Exposure: BIPA allows $1,000 per negligent and $5,000 per intentional violation, with no proof of harm required.

Fix: Show a consent screen before the camera starts: what is captured, what is measured, whether the image is stored or processed on device, how long it is kept, and how it is deleted. Record the consent, and offer a non-biometric path.

### 10. chatbot-policy-disclaimer

**AI chat widget with no policy disclaimer** · AI disclosure · medium · weight 5

An AI-backed chat widget is on the page with no visible note that the answers are automated, may be wrong, and are not the contract. The widget is the place customers will quote back to you.

Surface: A chat widget backed by a language model.

Exposure: A model that invents a refund, a delivery date or a legal term is a statement the business has to honour.

Fix: Put a persistent line under the composer — “Automated assistant. Answers may be inaccurate. Policies and prices in the help centre apply.” — link the policy page, escalate refund and legal questions to a human, and log the answers the widget gives.

## Craft checklist

### 3D

- Characters are scanned humans, wool dolls, sculpted GLB models, or photography. No box, sphere, cone, capsule, or torus-knot mascots.
- Renderer, geometries, materials, and textures are disposed on unmount; the animation loop is cancelled.
- A context-loss handler exists and restores or degrades gracefully.
- Canvases carry a label or are marked decorative, and provide fallback content.
- The scene has a static, useful poster frame for reduced-motion visitors.

### Motion

- Every animation is guarded by `@media (prefers-reduced-motion: no-preference)` or a reduced-motion check.
- No autoplaying parallax or scroll hijacking. Scroll-linked motion is optional and interruptible.
- Hover-only information is also available on focus and on touch.

### Audio

- Audio never starts without a visible opt-in control, and the control persists on screen.
- The AudioContext is created or resumed inside a user gesture.
- The page is fully usable and understandable with sound off, and the toggle shows state.

### 2D craft

- One focal anchor per view, with type scale and spacing carrying the hierarchy.
- Imagery is real or intentionally generated, not a blurred placeholder shape.
- Controls have visible focus states and real hover, active, and disabled states.

### Static UI

- Hero media is a real capture or a layered scene, never an empty box with a gradient.
- Product shots sit in a real device or browser frame with one consistent radius and shadow.
- No placeholder image service (placehold.co and friends) in shipped markup.

### Layout safety

- `documentElement.scrollWidth` equals `innerWidth` at 1440, 390 and 844 wide.
- Containers use `width: min(100% - 2rem, 1200px)`, not a fixed pixel width.
- Body copy sets `overflow-wrap: anywhere` where a long URL or handle can appear.

### Interaction states

- Every button, link and clickable card changes visibly on hover and on `:focus-visible`, measured as a computed-style or transform delta rather than assumed from a `:hover` rule.
- Hover is never the only way to reach information: focus and touch expose the same thing.
- Motion stays under 200ms on a control and runs once, not in a loop.

### Streaming layout

- A streamed answer, live feed or results list reserves its space with `min-height`, `aspect-ratio` or `contain-intrinsic-size`.
- Cumulative layout shift on load stays under 0.1, and the growing region never sits under the button a reader is aiming at.
- New rows arrive at the end of the reserved block and announce through a polite live region.

## Craft rules

Twelve checks run as the craft pass: six for 3D, audio and motion, four for static UI
and library-driven motion, and two for interaction states and streaming layout. Run them on their own with
`unslopme audit --no-design --no-copy --no-security <path>`.

### primitive-character

**Primitive geometry used as a character** · 3D · medium · weight 5

A sphere, box, capsule, or torus knot standing in for a person, mascot, or creature reads as programmer art. It is the fastest way to lose a non-technical audience.

Fix: Use a scanned human, a wool doll photograph, a sculpted GLB model, or a real object from the brand. If the scene is abstract, keep it abstract and do not label the primitive as a character.

### webgl-disposal

**WebGL resources are never disposed** · 3D · high · weight 6

A WebGL renderer, its geometries, materials, and textures, plus the animation loop, must be released when the component unmounts. Without disposal a single-page app leaks GPU memory until the context is lost.

Fix: Call `renderer.dispose()`, `geometry.dispose()`, `material.dispose()`, `texture.dispose()` in the cleanup path, cancel the animation frame or call `setAnimationLoop(null)`, and listen for `webglcontextlost`.

### webgl-context-loss

**No WebGL context-loss handling** · 3D · low · weight 3

Mobile browsers drop WebGL contexts when memory is tight or the tab is backgrounded. Without a handler the canvas freezes or goes black with no recovery.

Fix: Listen for `webglcontextlost` (prevent default), pause the loop, then rebuild on `webglcontextrestored`.

### audio-autoplay

**Audio starts without an opt-in control** · Audio · high · weight 5

Autoplaying audio, or creating an AudioContext on load, takes control from the visitor. Browsers block it, and when it does play it is jarring and inaccessible.

Fix: Show a visible sound toggle. Create or resume the AudioContext inside the click handler, remember the choice, and keep the page fully usable with sound off.

### reduced-motion

**Motion ignores prefers-reduced-motion** · Motion · medium · weight 5

Animation and long transitions that run regardless of the user setting can cause dizziness and nausea. It is also the first thing an accessibility review checks on a 3D page.

Fix: Wrap decorative animation in `@media (prefers-reduced-motion: no-preference)`, or gate the render loop on `matchMedia("(prefers-reduced-motion: reduce)")` and show a static frame.

### canvas-a11y

**Canvas has no accessible name or fallback** · 2D craft · low · weight 3

A bare canvas is an empty rectangle to a screen reader. Without a name or fallback it announces nothing about the content or its purpose.

Fix: Add `role="img"` and a descriptive `aria-label`, or mark it decorative with `aria-hidden="true"`, and include fallback text inside the element.

### motion-library-reduced-motion

**Animation library with no reduced-motion path** · Motion · medium · weight 5

An imported animation library (Motion, GSAP, Anime, Lottie, Three, Lenis) runs every entrance, every scroll effect and every gesture regardless of the visitor’s motion setting. The CSS check cannot see it, because the animation lives inside the library.

Fix: Use the library’s own escape hatch: `useReducedMotion()` or `<MotionConfig reducedMotion="user">` in Motion, `gsap.matchMedia()` with a `(prefers-reduced-motion: reduce)` branch and `gsap.set()` to the final state, `lottie.setSpeed(0)` or a static poster frame, and never start a canvas loop when `matchMedia("(prefers-reduced-motion: reduce)").matches`.

### static-hero-no-depth

**Hero media slot left as an empty box** · Static UI · medium · weight 4

The hero reserves a slot called media, visual or mockup and fills it with a div, a gradient or nothing. The layout then reads as a wireframe with a headline: it has the composition of a product shot without the product.

Fix: Put a real capture in that slot — a photograph, a screen recording poster, or a layered scene with two or three depth planes and one cut-out foreground element. Frame it once and reuse the same radius and shadow everywhere.

### generic-placeholder-mockup

**Placeholder image or drawn browser chrome used as a product shot** · Static UI · medium · weight 4

A grey placeholder service, or a hand-drawn browser bar with three dots above an empty panel, tells the reader the product does not exist yet. It is the single most common giveaway on a generated landing page.

Fix: Replace it with a real screenshot inside a device or browser frame, or drop the frame and let the capture carry the section. If the product is not built, show the one real artefact you do have: a document, a message, a receipt.

### missing-viewport-overflow-guard

**Fixed-width layout with no overflow guard** · Layout · low · weight 3

A container pinned to 1200px or wider, with no `overflow-x` guard and no `max-width: 100%` anywhere, produces a horizontal scrollbar on a 390px phone and clipped content in landscape. The screenshot looks fine at desktop width, which is why it ships.

Fix: Use `width: min(100% - 2rem, 1200px)`, keep `overflow-x: hidden` on the body only as a last resort, and test `documentElement.scrollWidth === innerWidth` at 1440, 390 and 844 wide.

### flat-hover-state

**Interactive control with no visible hover or focus change** · Interaction · medium · weight 5

The page has buttons, links or clickable cards, but no style rule that changes anything visible when the pointer is over them or when they take keyboard focus. A `:hover` that only sets `cursor: pointer` does not count: the control looks identical to its resting state, so the reader cannot tell it is alive.

Fix: Give every control one visible change on `:hover` and one on `:focus-visible`: a fill shift, a border colour, a 1 to 2% scale, a small translate, an underline or a shadow. Keep the change under 200ms, and never remove the focus ring without a replacement.

### uncontained-stream

**Streamed or late-loaded container with no reserved space** · Layout · medium · weight 4

A container that fills after paint — a streamed model answer, a live feed, a results list, a chat log — has no `min-height`, `aspect-ratio` or `contain-intrinsic-size`. Every token that arrives pushes the rest of the page down, which is the layout shift a reader feels as the page twitching under the cursor.

Fix: Reserve the region: give the container a `min-height` for the first two or three lines, or `contain-intrinsic-size` with `content-visibility: auto` for long lists. Insert arriving content at the end of a reserved block, and keep the growing column away from the controls the reader is aiming at.

### fake-hud-telemetry

**Fake HUD telemetry used as interface chrome** · Radical Restraint · medium · weight 6

Coordinates, bearings, mode strings, figure numbers, fraction chips and local-clock stamps belong to a drafting sheet, not to a hero. Stamped around a scene they read as fake instrument panel and pull attention off the work.

Fix: Delete the telemetry. Let the scene, the type and negative space carry the first screen. If a coordinate line genuinely belongs to the piece, render it once as a single muted 9px edge line — never a boxed HUD or a cluster of readouts.

### hud-stat-strip

**Numeric KPI stat strip inside the hero** · Radical Restraint · medium · weight 5

Four or more numeric stat tiles (04 · 4.8M · 09 · 60) lined up in the hero turn the first screen into a dashboard. The numbers look like proof but carry no context before the fold.

Fix: Move the numbers below the fold or into a click-to-open sheet, keep at most one proof point beside the headline, and let the scene or type own the hero.

### pill-wall-cluster

**Stacked pill badges and button clusters** · Radical Restraint · medium · weight 5

Five or more pills, chips or badges — or a row of pill buttons in a hero control cluster — read as a committee of controls. Each one dilutes the one action that matters.

Fix: Keep at most one primary control and two quiet text links in the hero. Use the object or scene itself as the interface (click the item to open it), and move secondary toggles into a sheet or below the fold.

### allcaps-eyebrow

**ALL-CAPS eyebrow above a heading** · Radical Restraint · low · weight 4

An eyebrow or kicker set in full capitals above every heading is one of the loudest generated-page tells. It adds a label where the headline should already be speaking.

Fix: Delete the eyebrow, or write it in sentence case with a real sentence that adds information the headline does not. Spend the boldness on one place instead of a label on every section.

### hover-outside-hover-media

**:hover rules outside @media (hover: hover)** · CSSOM · low · weight 4

A :hover rule written at the top level of the stylesheet sticks after a tap on a touch screen: the first tap applies the hover style and the second tap finally activates the control. Only hover-capable pointers should ever see it.

Fix: Wrap every hover-only block in `@media (hover: hover) { … }`. Keep `:focus-visible` outside the media query so keyboard users still get the state.

### ease-in-motion

**ease-in open or scale(0) pop-in** · Motion · low · weight 4

An ease-in curve starts slow and snaps at the end, which reads as a stutter on a UI open. A scale(0) start collapses the element to nothing and pops it back, which feels mechanical beside an ease-out or spring entrance.

Fix: Use an ease-out or spring curve (`cubic-bezier(0.22, 1, 0.36, 1)` or the library spring) for opens, and start from `scale(0.96)` with opacity instead of `scale(0)`.

### dialog-missing-overscroll

**Dialog or drawer with no overscroll-behavior: contain** · CSSOM · low · weight 4

When a dialog, drawer or sheet scrolls to its end, the scroll chains straight to the page behind it. The reader loses their place in both layers at once.

Fix: Add `overscroll-behavior: contain` to every scrollable dialog, drawer, menu and side panel, and clip the page scroll while the layer is open.

### touch-target-undersized

**Button sized under the 44px touch target** · Touch · low · weight 4

A button, tab or icon control with an explicit width or height under 44px is easy to miss on a phone. The pointer looks precise on desktop and fails on a thumb.

Fix: Give every button, tab, icon link and nav control a 44×44px minimum hit area — `min-width: 44px; min-height: 44px` (or 44px padding on one axis) — even when the visible glyph is smaller.

## The runtime gates

Three gates pair static rules with measurements in headless Chromium, because a screenshot cannot prove them: a control can look finished at rest and stay identical under the pointer, a streamed panel can look fine after it fills while the page jumped for the first second, and a hero can look calm while its CSSOM leaks :hover, ease-in, chained scroll and under-44px tap targets. `npx unslopme-verify --dir <build>` runs the runtime half.

# The UnslopMe gates

The checks a screenshot cannot pass for you.

## Hover-Delta Gate

A control that looks identical at rest and under the pointer is a picture of a control. The gate hovers each button, link and card, then focuses it, and compares the visible computed properties against the resting state.

- **Inspired by:** ns-ui (github.com/nikolas-sapa/ns-ui)
- **Static rules:** `flat-hover-state`
- **Runtime checks:** `hover-delta`
- **Passes when:** Every measured control changes at least one of transform, background, colour, border, shadow, opacity, outline, underline, tracking or clip-path.
- **Fails when:** A control reports no visible delta on hover and none on focus, or its only hover declaration is `cursor: pointer`.
- **How it measures:** Playwright moves a real pointer to the control, waits for the transition, and reads `getComputedStyle` on the element and up to three children.
- **Fix:** Add one visible change on `:hover` and one on `:focus-visible` — fill, border, a 1 to 2% scale, a small translate, an underline or a shadow — under 200ms, and keep the focus ring.

## Zero-CLS Streaming & Reduced-Motion Gate

A streamed answer, feed or result list that grows after paint moves everything below it, and a canvas loop that ignores the motion preference keeps drawing for someone who asked it to stop. The gate reads layout-shift entries, inspects live containers for reserved space, and counts animation frames under emulated reduced motion.

- **Inspired by:** affectUI (affectui.com) and easy-3dkit (github.com/Agrim-Sigdel/easy-3dkit)
- **Static rules:** `uncontained-stream`, `reduced-motion`, `motion-library-reduced-motion`
- **Runtime checks:** `layout-shift`, `streaming-container`, `canvas-motion`
- **Passes when:** Cumulative layout shift under 0.1, every live container reserving height or containment, and under 18 canvas frames per 600ms with reduced motion on.
- **Fails when:** CLS reaches 0.1, a live or streaming container reserves no height, or a visible canvas keeps drawing more than 18 frames in 600ms with `prefers-reduced-motion: reduce`.
- **How it measures:** A PerformanceObserver records layout-shift entries from first paint, a probe reads computed min-height, aspect-ratio and containment on live containers, and a wrapped requestAnimationFrame counts frames under emulated reduced motion.
- **Fix:** Reserve the streaming region with `min-height`, `aspect-ratio` or `contain-intrinsic-size`; insert rows at the end of the reserved block; gate the render loop on `matchMedia("(prefers-reduced-motion: reduce)")` and draw one static frame instead.

## Radical Restraint & CSSOM Craft Gate

A hero buried under fake telemetry, KPI strips, pill walls and ALL-CAPS eyebrows spends its attention on interface noise instead of the work. And three quiet CSS habits break real devices: :hover rules that latch after a tap, ease-in and scale(0) opens, sluggish transitions, dialogs that chain-scroll the page behind them, and tap targets under 44px. The gate counts the HUD clutter at the source, reads the live CSSOM for hover wrapping, timing curves, overscroll containment and target size, and presses each sampled control with a real pointer to confirm it answers.

- **Inspired by:** Radical Restraint (2026-12-23) and ui-skills.com craft rules (2026-12-24)
- **Static rules:** `fake-hud-telemetry`, `hud-stat-strip`, `pill-wall-cluster`, `allcaps-eyebrow`, `hover-outside-hover-media`, `ease-in-motion`, `dialog-missing-overscroll`, `touch-target-undersized`
- **Runtime checks:** `touch-targets`, `hover-media-query`, `ease-in-transition`, `dialog-overscroll`, `transition-timing`, `active-feedback`
- **Passes when:** No fake telemetry, hero KPI strip, 5+ pill wall or ALL-CAPS eyebrow; every :hover rule sits inside @media (hover: hover); no ease-in open or scale(0); transitions stay at or under 700ms with delays under 250ms; every dialog or drawer carries overscroll-behavior: contain; every interactive target is at least 44×44px; every pressed control shows a visible :active state.
- **Fails when:** A coordinate, bearing, clock or figure label appears as chrome; 4+ stat tiles or 5+ pills stack in the hero; an eyebrow is ALL CAPS; :hover leaks outside (hover: hover); ease-in or scale(0) opens an element; a transition runs past 700ms; a dialog lacks overscroll-behavior: contain; a tap target measures under 44px; a pressed control looks identical to its hovered state.
- **How it measures:** Static rules read the markup and stylesheets; the runtime half walks document.styleSheets (CSSOM) for :hover outside hover media queries, ease-in, scale(0) and slow transition timing and dialog overscroll rules, measures getBoundingClientRect() on every interactive control, and holds each sampled control down with a real pointer to compare its pressed and hovered computed styles.
- **Fix:** Cut the HUD: one wordmark, one headline and one control (the scene itself). Wrap every :hover block in @media (hover: hover). Use ease-out or a spring and never scale(0). Add overscroll-behavior: contain to dialogs and drawers. Give every button, tab, icon link and input a 44×44px minimum hit area.

Run the runtime half with `npx unslopme-verify --dir <build>` or `--url <page>`.

## The non-slop stack

65 curated entries across six shelves — 17 motion · 20 ui · 2 fonts · 5 mockups · 12 visuals · 9 reference. Browse them with `unslopme stack [category]`, rank them against a brief with `unslopme stack --need "..."`, or call `recommend_stack` over MCP. Every entry records the licence it arrives under, because four of them change what a project may ship: React Bits, Animate UI and viberdy-dev/ui are MIT with a Commons Clause, Volt UI states MIT but ships no LICENSE file in its repository, and a closed-source Fontshare family may not be redistributed inside a template. Two gallery entries are CC0 or MIT lists whose linked projects keep their own terms.

### Motion and dynamic UI

Engines and tools that make a page move with intent: springs, timelines, scroll, canvas and video.

| id | Entry | Kind | Install | Licence |
| - | - | - | - | - |
| `motion` | Motion | engine | `npm i motion` | MIT |
| `anime` | Anime.js | engine | `npm i animejs` | MIT |
| `lottie-web` | Lottie Web | engine | `npm i lottie-web` | MIT |
| `motion-canvas` | Motion Canvas | engine | `npm i @motion-canvas/core` | MIT |
| `remotion-skills` | Remotion agent skills | skill | — | No licence file in the repository — read the terms before redistributing |
| `two` | Two.js | library | `npm i two.js` | MIT |
| `konva` | Konva | library | `npm i konva` | MIT |
| `lume` | Lume | library | `npm i lume` | MIT |
| `manim` | Manim | engine | `pip install manim` | MIT |
| `ola` | Ola | library | `npm i ola` | MIT |
| `shifty` | Shifty | engine | `npm i shifty` | MIT |
| `tweenjs` | TweenJS | engine | `npm i @createjs/tweenjs` | MIT |
| `gifenc` | Gifenc | library | `npm i gifenc` | MIT |
| `html-in-canvas` | HTML-in-Canvas demos | demos | — | Apache-2.0 for the repository; each linked demo stays with its own author and licence |
| `jitter` | Jitter | tool | — | Hosted product — free tier, paid plans |
| `dialkit` | DialKit | tool | — | Hosted product — check the current plan |
| `motionsites-skill` | MotionSites Claude skill | skill | — | MIT for the instructions, references and scripts; the examples/ and media/ folders are excluded |

### UI sections and component libraries

Components and sections you copy into the project, with the licence each one arrives under.

| id | Entry | Kind | Install | Licence |
| - | - | - | - | - |
| `shadcn-ui` | shadcn/ui | components | `npx shadcn@latest init` | MIT |
| `cult-ui` | Cult UI | components | — | MIT |
| `magic-ui` | Magic UI | components | — | MIT |
| `animate-ui` | Animate UI | components | — | MIT with a Commons Clause: use inside products, do not resell the components themselves |
| `react-bits` | React Bits | components | — | MIT with a Commons Clause: use inside products, do not resell the components themselves |
| `21st-dev` | 21st.dev | components | — | Mixed: each component carries its own licence, and some are paid |
| `oversight-templates` | Oversight Supply templates | templates | — | Paid product with free samples |
| `oversight-sections` | Oversight Supply sections | sections | — | Paid product with free samples |
| `oversight-components` | Oversight Supply components | components | — | Paid product with free samples |
| `recordmee-sections-3d` | Recordmee 3D sections | sections | — | Creator-attributed: check each section before reuse |
| `lounchpad` | Lounchpad | design-system | — | Hosted product — check the current plan |
| `toolcraft` | Toolcraft | kit | — | Open source — confirm the repository licence before shipping |
| `readymag` | Readymag | builder | — | Hosted product — paid plans |
| `ns-ui` | ns-ui | components | `npx shadcn add https://design.helpmarq.com/r/<name>.json` | MIT |
| `easy-3dkit` | easy-3dkit | components | `npm i easy-3dkit three @react-three/fiber @react-three/drei gsap` | MIT |
| `volt-ui` | Volt UI | components | `npm i @volt-ui/react` | MIT per the repository README badge; no LICENSE file is present in the repository, so confirm before redistributing |
| `depthui` | Depth UI | components | — | MIT |
| `viberdy-ui` | viberdy-dev/ui | components | `npx shadcn@latest add viberdy-dev/ui/<component>` | MIT with a Commons Clause: use in personal, commercial and client work, do not resell the components as a library |
| `affectui` | affectUI | components | `npx shadcn@latest add https://www.affectui.com/r/<name>.json` | 75 free items under MIT; 238 Pro items require a one-time purchase and an access key |
| `recordmee-design` | Recordmee Design | design-system | — | Paid subscription: the site answers HTTP 402 without a plan (checked 2026-12-16) |

### Typefaces

Where to get a face worth setting, and how to serve it without shipping a visitor’s IP to a third party.

| id | Entry | Kind | Install | Licence |
| - | - | - | - | - |
| `fontshare` | Fontshare | fonts | — | Free for personal and commercial use: SIL OFL for open-source families, ITF Free Font License for closed-source families |
| `fontinlogo` | Font In Logo | tool | — | Hosted free reference — the fonts themselves are commercial and are not distributed |

### Mockups and product shots

Frames, screenshots and looping product video, so a hero shows the product instead of a grey box.

| id | Entry | Kind | Install | Licence |
| - | - | - | - | - |
| `shots` | Shots | mockup | — | Free to use in the browser |
| `shipframe` | Shipframe | mockup | — | Free to try, $19 once |
| `shotbase` | Shotbase | tool | — | macOS app — check the current plan |
| `shotreel` | Shotreel | video | — | Free account: 20 templates at up to 720p, no watermark |
| `premotio` | premotio | video | — | Hosted product — check the current plan |

### Backgrounds, icons and imagery

Gradients, dither, ASCII, isometric icons, illustration and art-directed imagery.

| id | Entry | Kind | Install | Licence |
| - | - | - | - | - |
| `backgrounds-supply` | backgrounds.supply | backgrounds | — | Hosted product: free tools and freebies, paid collections. Check the licence agreement for each asset |
| `gradient-lab` | Gradient Lab | backgrounds | — | Free tool inside backgrounds.supply |
| `animated-background` | Animated Background generator | backgrounds | — | Free tool inside backgrounds.supply |
| `backgrounds-freebies` | backgrounds.supply freebies | backgrounds | — | Free downloads: read each asset’s terms |
| `ascii-magic` | ASCII Magic | animation | — | Hosted library — check the terms per piece |
| `dotforge` | DotForge | backgrounds | — | Free web tool — check the terms |
| `isocons` | Isocons | icons | — | Free SVGs |
| `hugeicons` | Hugeicons | icons | — | Stroke Rounded free set: MIT. Other styles and the full library are paid |
| `neaticons` | Neat Icons | icons | — | Mix of free and paid styles — check the licence page |
| `whirrls` | Whirrls | illustration | — | Paid asset library — check the terms |
| `sceneries` | Sceneries | imagery | — | Hosted library — check the terms per collection |
| `ideogram` | Ideogram | imagery | — | Hosted product with an API — paid plans |

### Reference and inspiration

Searchable galleries of real interfaces, so the layout comes from evidence rather than memory.

| id | Entry | Kind | Install | Licence |
| - | - | - | - | - |
| `refero` | Refero | inspiration | — | Hosted gallery — reference only, do not copy the screens |
| `designbookmark` | DesignBookmark | inspiration | — | Hosted index — reference only |
| `profiles-gallery` | profiles.gallery | inspiration | — | Hosted gallery — reference only |
| `vibrant` | Vibrant Design | inspiration | — | Hosted product — check the current plan |
| `inspicado` | Inspicado | inspiration | — | Hosted gallery — reference only |
| `awesome-design-stack` | awesome-design-stack | index | — | CC0-1.0: public domain dedication, no attribution required |
| `awesome-3d-ai-websites` | awesome-3d-ai-websites | index | — | MIT for the list itself; every linked engine and demo keeps its own licence |
| `recent-design` | Recent | inspiration | — | Hosted gallery — reference only, do not copy the screens |
| `slidshift` | Slidshift | templates | — | 135 slides free with an account; the rest are paid |

### Practices

- **One motion engine per page.** Pick a single engine (Motion, GSAP, Anime or a canvas library) and let CSS handle the rest. Two engines on one page means two loops, two cleanup paths and a doubled bundle.
- **Every entrance has a still frame.** Gate decorative motion behind `prefers-reduced-motion: no-preference`. In JavaScript use `useReducedMotion()` or `matchMedia("(prefers-reduced-motion: reduce)")` and render the final state directly.
- **One animated component library, read its licence.** shadcn/ui plus one animated library is the working pair. React Bits and Animate UI ship MIT with a Commons Clause: fine inside a product, not fine to resell as a component pack.
- **Self-host the typeface.** Download the WOFF2, subset it, serve it from your own domain with `font-display: swap`. A third-party font CDN sends every visitor’s IP to someone else before the page paints.
- **Frame a real screenshot, not a drawn browser.** A div with three dots and a gradient is not a product shot. Put a real capture in a device or browser frame, and keep the frame’s shadow and radius consistent across the page.
- **Depth comes from layers.** Real photography across three or four depth planes, plus one cut-out foreground element, reads as 3D. A single flat hero illustration at 40% opacity reads as a template.
- **A resting control is half a control.** Every button, link and card changes on hover and on keyboard focus: a transform, a shift in fill, an underline, a shadow. A control that looks identical at rest and under the pointer reads as an image of a control. Test it: hover each one and compare computed styles, do not trust the presence of a `:hover` rule.
- **Reserve the space before the text arrives.** A streamed answer, a live feed or a result list that grows after paint shifts everything below it. Give the container a `min-height`, `aspect-ratio` or `contain-intrinsic-size`, and keep the growing region out of the reading column. Cumulative layout shift stays under 0.1.

## Configuration

`.unslopme.json` in the project root, or in any parent directory:

```json
{
  "threshold": 85,
  "format": "terminal",
  "ignore": ["legacy"],
  "ignoreDirs": ["fixtures"],
  "copy": true,
  "craft": true,
  "design": true,
  "security": true
}
```

Command line flags always win over the file. The walker also skips node_modules, dist, build, coverage, vendor, and test directories (test, tests, __tests__, spec) by default. Audit a single test fixture by passing its path directly.

## Report shape

```json
{
  "tool": "unslopme",
  "version": "1.4.0",
  "schemaVersion": 1,
  "target": "dist",
  "targetKind": "directory",
  "generatedAt": "2026-01-01T00:00:00.000Z",
  "score": 72,
  "grade": "C",
  "passed": false,
  "threshold": 85,
  "summary": {
    "files": 12,
    "analysedFiles": 14,
    "findings": 9,
    "bySeverity": { "critical": 0, "high": 2, "medium": 5, "low": 2, "info": 0 },
    "byCategory": { "color": 3, "layout": 2, "type": 2, "copy": 2 },
    "bySource": { "design": 6, "copy": 2, "craft": 1, "security": 1 }
  },
  "security": { "points": 10, "failed": 1, "passed": 4, "notApplicable": 5, "critical": 0, "failedIds": ["third-party-font-cdn"] },
  "findings": [
    {
      "id": "split-hero",
      "title": "Two-column split hero (copy left, image right)",
      "category": "layout",
      "severity": "high",
      "weight": 8,
      "message": "...",
      "fix": "...",
      "count": 1,
      "evidence": [{ "file": "index.html", "line": 12, "snippet": "<header class=\"hero\">" }]
    }
  ],
  "paletteSuggestion": { "reason": "...", "palette": { "roles": { "dominant": "#131b1a" } } },
  "heroSuggestion": { "splitHero": true, "recommended": { "id": "bento-mosaic" } }
}
```

Every finding has a stable id, a category, a severity, a weight, the evidence lines, and one concrete fix.

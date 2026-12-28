# Henri Delacroix — Bespoke Tailor's Cutting Table (Template #171 · Desk #7 of 10)

**A tactile, top-down 3D tailor's cutting table** built with **Next.js 15 App Router (static export) + React 19.1 + Three.js r170 + lucide-react**. At the centre lies a linen-bound swatch book: click it, the cover hinges open like a real cloth book and six woven swatch pages turn over the spine as you scroll — *Houndstooth Cashmere, Midnight Herringbone, Brushed Flannel, Chalk Pinstripe, Mohair Fresco, Silk-Pile Velvet*. Heavy nickel shears snip and swing the whole table from **Showroom Daylight** into an **Evening Fitting Lamp**; a manila pattern card and coiled yellow tape measure open the construction process; a brass spool tray and burgundy silk lining open atelier history and press; and a stamped fitting ticket opens a booking sheet with a validated form, an `HD-26-####` reference, a ready-made `mailto:` draft and a printable measurement & price guide.

Everything on the table — the charcoal wool baize, the herringbone-bound cover with gold foil, the six cloth weaves, the manila pattern card, the tape measure, the thread, the ticket — is **procedural Canvas 2D texture** generated in the browser. No image files, no CDN fonts, no external requests.

- **Live (csb.app):** https://2wrth2.csb.app/
- **Editor (CodeSandbox):** https://codesandbox.io/s/2wrth2
- **Sandbox id:** `2wrth2`
- **Source:** `templates/desk-tailor-henri-nextjs/`
- **Static export:** `out/` (21 files, ~1.7 MB on disk, ~1.66 M chars for the Define API)
- **Verification harness:** `/workspace/tailor-verify/` (`verify.mjs`, `lib.mjs`, `png.mjs`, `serve-lib.mjs`, `deploy.py`, `deliver-shots.mjs`, `explore.mjs`, `shot.mjs`)
- **Live screenshots:** `downloads/desk-tailor-live.png`, `downloads/desk-tailor-swatches.png`, `downloads/desk-tailor-sheet.png`, `downloads/desk-tailor-mobile.png`

---

## 1. Quick facts

| Field | Value |
| --- | --- |
| Template number | **#171** — Desk #7 in the 10-different-kinds 3D tactile desk series |
| Persona | **Henri Delacroix** — master tailor & menswear patternmaker, 14 rue du Garet, 69001 Lyon |
| Email / reference | `atelier@henridelacroix.example` · receipt prefix `HD-26-####` |
| Stack | Next.js 15.5.31 (App Router, `output: 'export'`, `trailingSlash: true`), React 19.1.1, Three.js 0.170.0, lucide-react 0.469.0 |
| Fonts | Self-hosted WOFF2 data URIs inlined into `app/fonts.css` (146 KB, 5 faces): **Bodoni Moda** (Didone display serif), **Archivo** (UI sans), **IBM Plex Mono** (tickets, codes, guides), **La Belle Aurore** (chalk notes & signatures). Zero runtime font requests |
| Palette | **Charcoal Wool `#1F2126`** baize · **Herringbone Slate `#3A3F47`** · **Tailor's Chalk Gold `#D4AF37`** · **Burgundy Silk `#7A283B`** · **Nickel Shears `#B8C0C8`** · **Chalk Ice `#EEF0F3`**. No warm cream ground, no pure black |
| Renderer | WebGLRenderer, ACES tone mapping, PCF 1024 shadow map (re-rendered only while something moves), procedural PMREM studio environment (cool window panel + warm bounce), **render-on-demand** (idle = zero GPU work) |
| 3D budget | ~146 draw calls, ~25.5 k triangles, 33 canvas textures (built at start-up after `document.fonts.ready`) |
| Interaction | Raycast picking on invisible hit volumes; camera + object **spring integrators** (camera k=58 c=15.2, cover k=110 c=22, swatch pages k=100 c=19, lamp k=34 c=12.5, lifts k=220 c=25, shears snip analytic envelope over 0.6 s) |
| Inputs | mouse drag / wheel, touch drag / tap / one-flick-per-gesture swipe, keyboard (arrows, Enter/Space, Esc), chrome pills |
| Chrome | Single-line top-right pills `Swatches · Process · Atelier · Fitting` + `Lamp` toggle + sound toggle (muted by default); one bottom hint pill; a `Back to table` pill when zoomed |
| Fallback | Full semantic reading page when WebGL is unavailable or `?no3d=1`; an always-present `.sr-only` mirror of every word on the table |
| Verification | **457 / 457 checks passed, 0 failed** on the **local `out/`** build (11 runs) and **537 / 537, 0 failed** on the **live `csb.app`** deploy (14 runs): desktop 1440×900 · mobile 390×844 touch · landscape 844×390 touch · reduced-motion 1440×900 · WebGL-off fallback · WebGL context-loss recovery |

---

## 2. What makes this template distinctive

1. **A swatch book that behaves like a swatch book, not a slider.** The cover is hinged on the spine (`coverPivot.rotation.z` 0 → 180°, pivot dropping to the table so it lands flat to the left with its marbled burgundy ex-libris endpaper facing up). Six swatch boards are bound on a brass rivet at the spine edge: scrolling, flicking, or pressing ← → turns the active page over the spine (`rotation.z` 0 → π) so it lands face-down on the open cover, where the reverse label and burgundy library stamp pile up as you read deeper. ArrowUp / scrolling back lifts the last page out of the pile again.
2. **Six genuinely different woven cloths, drawn per pixel.** Houndstooth (4×4 dog-tooth unit with woven block edges), herringbone (chevron banding with a raised twill ridge), brushed flannel (2/1 twill + mottled nap + fuzz fibres), chalk pinstripe (twill ground, woven gold stripe + companion hairline), mohair fresco (plain weave + diagonal sheen), silk-pile velvet (fold-driven sheen with a tone-on-tone damask lattice) — each with a printed label band (N°, kind, cloth, gsm, mill), a woven selvedge strip and a brass eyelet, plus a separate printed reverse card.
3. **The shears snip, and the snip changes the light.** Clicking the heavy nickel shears plays a two-snip envelope (open to 13.5° per blade, snap shut, half-open, snap shut) with a chalk-block hop, and flips the lighting mood between **Showroom Daylight** (cool window key, bright hemisphere, env 1.0, exposure 1.08, gold accent) and **Evening Fitting Lamp** (warm amber key from the lamp side, dim hemisphere, rim glow, point-light pool at 46 cd, env 0.42, burgundy accent). The `Lamp` chrome toggle drives the same state, including the CSS `--accent` token swap across every overlay.
4. **The manila pattern card carries real pattern notation** — a jacket-front outline, pocket placement, notches, punch holes, grainline arrow double-ended, `DEVANT — 50`, `DROIT FIL`, chalk handwriting (`épaule + 6 mm`, `manche 62`), a burgundy house stamp — and the yellow tape measure is a coiled torus pair plus a hand-swept tube tail with centimetre ticks and numerals.
5. **The fitting sheet is a working inquiry flow.** Native validation (name, email, preferred date not in the past, commission select, atelier / home-visit segmented control, notes), inline `role="alert"` errors with `aria-invalid`, then a receipt with an **`HD-26-####`** reference (FNV-1a of the request), a one-line summary, **Open email draft** (`mailto:` with the code in the subject and the full body), **Copy request**, **Book another fitting**, **Copy email**, and a printable **Measurement & price guide** `<dialog>` (six-commission price table, the eighteen measurements, what is included, `@media print` stylesheet).
6. **Overlays are anchored, not centred.** Process, Atelier and Fitting are plain DOM sheets positioned every frame over the camera-projected footprint of the 3D prop they belong to (pattern card, spool tray, fitting ticket): they fly in with the camera, never cover the chrome, clamp inside the viewport and switch to a single-column container-query layout when the panel gets narrow.
7. **Muted-by-default Web Audio.** Sound stays off until the visitor turns it on: a two-part metallic snip + ping for the shears, a switch click for the lamp, and a soft cloth brush when a swatch turns (all synthesised — no audio files).

---

## 3. The five interactive props

| # | Prop | Where | Click does | Inside |
| --- | --- | --- | --- | --- |
| 1 | **Unfolded Wool Fabric Swatch Book** | Centre | Camera springs over the swatch page; cover hinges 180° on the spine; swatch pages turn over the rivet | **Scroll / swipe / arrows** turn six cloth swatches — *Houndstooth Cashmere · Midnight Herringbone · Brushed Flannel · Chalk Pinstripe · Mohair Fresco · Silk-Pile Velvet*. Click/tap the active swatch (or Enter) opens its `<dialog>` **Garment dossier**: kind chip, commission no., lead time, handwritten cloth note, story, six cloth facts (mill, weight, weave, composition, fittings, guide price), silhouette paragraph, four cut notes, “in the cutter’s hand”, **Previous / Next cloth** (which also turns the 3D page behind it), ← → keys |
| 2 | **Heavy Nickel Tailor's Shears & Chalk Block** | Top-left | Two-snip animation + toggles **Showroom Daylight ↔ Evening Fitting Lamp** for the whole table; same state as the chrome `Lamp` toggle | Two bevelled blades, capsule shanks, ebonised bows (one with a burgundy silk ribbon), brass pivot screw with slotted nickel cap; rounded tailor's chalk block with a chalk-dust decal |
| 3 | **Manila Pattern Card & Yellow Tape Measure** | Top-right | Camera zooms; **Construction, Fittings & Process** sheet anchors over the card | Pattern-front piece, grainline arrow, notches, punch holes, chalk notes, house stamp; coiled tape (two flattened tori + swept tube tail) with 100 cm of ticks; the sheet lists 6 process steps with timings, the 3 fittings, 4 house rules, 6 cloth-&-mill rows and a sizing-consultation note |
| 4 | **Brass Spool Tray & Burgundy Silk Lining** | Bottom-left | Camera zooms; **Atelier History & Press** sheet anchors over the tray | Hammered brass tray with rim, four turned-wood spools wound in burgundy silk / gold / slate / ice thread, a draped burgundy silk-lining square with hem stitch and fold displacement; the sheet carries the three-chapter house story with drop cap and signature, a 6-row timeline (1972–2026), 3 press quotes and visiting details |
| 5 | **Stamped Fitting Ticket & Pencil** | Bottom-right | Camera zooms; **Book a Fitting** sheet anchors over the ticket | Letterpress ticket (stub + perforation + notches + burgundy oval stamp + serial `HD-26-____`) with a charcoal pencil (hex body, gold band, brass ferrule, wood cone, graphite tip). Sheet: Copy email, **Measurement & price guide** → printable `<dialog>` (price table, 18 measurements, 5 inclusions), validated form — Name, Email, Preferred date, Commission (7), Where (Atelier / Home visit), Notes — inline errors, then receipt **`HD-26-####`**, summary line, **Open email draft**, **Copy request**, **Book another fitting** |

Supporting décor (non-interactive, real geometry): maple yardstick with cm ticks and brass inlay, folded cloth remnant (slate herringbone over gold houndstooth), charcoal wool pincushion with seven nickel/brass/burgundy pins, three horn buttons, and two tailor's-chalk pattern decals (sleeve outline, notches, grainline arrow, “manche / droit fil”) laid on the baize.

---

## 4. UI chrome & overlays

- **Top-right single-line nav** (`nav.chrome-nav`): `Swatches`, `Process`, `Atelier`, `Fitting` — frosted-glass pills (`aria-pressed` reflects the active view) + the **`Lamp` toggle** (a tiny lamp face whose dot slides and glows amber via CSS vars; label collapses to the dot ≤ 640 px) + a **sound toggle** (44×44 icon, `aria-pressed`, muted by default).
- **`Back to table`** pill appears whenever the view is not `desk` (top-left on desktop/landscape, bottom-left round button on phones). Esc does the same; in the book ← ↑ ↓ → / PageUp / PageDown / Enter also work.
- **One bottom hint pill**, context-aware and `aria-live="polite"`: desk → “Drag to look around. Click a prop to open it.”; book → `{cloth} · Swatch n of 6 — scroll to turn the cloth, click to read its dossier.` (touch: “…swipe up to turn, tap to read.”). No hint while an anchored sheet is open (the sheet carries its own copy).
- **Toast pill** for copy confirmations; **zero** HUD bloat, **zero** uppercase eyebrows, **zero** fake telemetry / coordinates / clocks.
- **Dialogs** are native `<dialog>.showModal()` in the top layer with `overscroll-behavior: contain`, sticky 44 px close button, Esc + backdrop click to close, focus returns to the trigger.

---

## 5. Craft-rule compliance (audited by the harness via CSSOM + DOM)

- **`@media (hover: hover)`**: every `:hover` rule in every stylesheet sits inside a hover-capable media query (rule-by-rule CSSOM audit: 0 leaks).
- **No `ease-in` on UI opens, no `scale(0)`**: audited across all style rules and keyframes (0 hits); dialogs scale from 0.97, sheets rise + fade.
- **Instant focus rings**: `:focus-visible { outline: 2px solid var(--gold); outline-offset: 2px }`, never tweened.
- **Interruptible / spring state**: springs integrate in sub-steps; any new input retargets mid-flight.
- **`overscroll-behavior: contain`** on `.ov-scroll`, `.dlg-scroll`, `.guide-paper` (computed-style checked).
- **`-webkit-tap-highlight-color: transparent`** on pills/buttons/canvas.
- **Concentric radii / optical padding / tabular numerals** (`font-variant-numeric: tabular-nums` on codes, prices, dates, counts), **`text-wrap: balance`** on headings, **`prefers-reduced-motion`** snaps every spring and animation (no snip flight, instant cover/flip/lamp), **44×44 px** minimum targets on all chrome and overlay controls.
- **No `backdrop-filter` on dialog backdrops** (plain rgba dim) and render-on-demand rendering to keep the GPU quiet.

---

## 6. Verification

Harness: `/workspace/tailor-verify/verify.mjs` (Playwright + `png.mjs` pixel diffs).

- **Local `out/`:** `457 / 457` checks, `0` failed — 11 runs: `desktop:1` 36, `desktop:2` 75, `mobile:1` 34, `mobile:2` 73, `landscape:1` 34, `landscape:2` 73, `reduced:1` 32, `reduced:2` 41, `reduced:3` 50, `fallback` 6, `ctxloss` 3.
- **Live `https://2wrth2.csb.app/`:** `537 / 537` checks, `0` failed — 14 runs: `desktop:1/2/3` 36 + 47 + 56, `mobile:1/2/3` 34 + 45 + 54, `landscape:1/2/3` 34 + 45 + 54, `reduced:1/2/3` 32 + 41 + 50, `fallback` 6, `ctxloss` 3.
- **Measured highlights (local):** lamp whole-table pixel diff `96.7 %` desktop / `92.6 %` mobile / `92.1 %` landscape / `97.2 %` reduced, and **0 %** when toggled back to daylight (pixel-identical); book opening `62.8 %`; first swatch flip `38.5 %`; dossier dialog `86.4 %`; process sheet `73.2 %`; fitting sheet `56.3 %`; receipt `HD-26-6686`; shears snip frozen at full open `snip 0.997 / 13.46°` per blade; `0 px` horizontal overflow everywhere; `CLS < 0.02` in every profile; `0` console errors, `0` page errors, `0` external requests, `0` failed requests.
- **Extras:** `?no3d=1` and WebGL-blocked contexts auto-switch to the semantic fallback (6/6 checks); scripted `WEBGL_lose_context` loss → restore recovers textures, lights and PMREM environment (3/3 checks, pixel diff 0).
- **Re-running:** the harness splits a profile into parts because headless software GL (SwiftShader) drops its WebGL context after roughly two minutes of continuous capture; each part starts from a clean page load. Examples:
  - `CFG_FILTER=desktop PART=1 MERGE=1 SKIP_EXTRA=1 ./run.sh verify.mjs` (then `PART=2`, `PART=3`; `CFG_FILTER=mobile|landscape|reduced`; finally `CFG_FILTER=nofallback MERGE=1 ./run.sh verify.mjs` for fallback + context-loss)
  - live: prefix `URL=https://2wrth2.csb.app/ TAG=live`.
  - `MERGE=1` accumulates into `verify-local.json` / `verify-live.json`; omit `CFG_FILTER` to run a whole profile in one pass (`PART=all`) when the session is fresh.

---

## 7. File map

```
templates/desk-tailor-henri-nextjs/
├─ package.json · next.config.mjs · sandbox.config.json · README.md
├─ out/                         static export (21 files, deployed via Define API)
└─ app/
   ├─ layout.js                 metadata, keywords, viewport, icons (data-URI favicon)
   ├─ page.js                   <TailorDesk/>
   ├─ fonts.css                 self-hosted WOFF2 data URIs (generated by tailor-work/fetch_fonts.py)
   ├─ data/content.js           PERSON · PALETTE · SWATCHES (6) · PROCESS · ATELIER · FITTING · GUIDE
   ├─ styles/desk.css           tokens, chrome, overlay sheets, process/atelier/fitting panels
   ├─ styles/dialogs.css        dossier + guide <dialog> styles, print stylesheet
   ├─ styles/fallback.css       screen-reader mirror + no-WebGL page
   ├─ components/               TailorDesk (gate) · DeskStage (state/overlays) · Chrome · ProcessPanel
   │                            AtelierPanel · FittingPanel · DossierDialog · GuideDialog · AccessibleContent
   └─ lib/
      ├─ layout.js              world layout (landscape + portrait), book dimensions, zoom view frames
      ├─ scene.js               assembles the table, props, materials, lights (procedural textures)
      ├─ stage.js               TailorStage: renderer, springs, picking, snip envelope, lamp mood, overlays
      ├─ canvas.js              Canvas 2D helpers (grain, fibres, blotches, spaced text, toTexture…)
      ├─ texTable.js            baize, chalk decals, yardstick, brushed bump, herringbone/houndstooth tiles
      ├─ texBook.js             cover, inner page, endpaper, 6 swatch fronts, 6 swatch backs
      ├─ texPattern.js          manila pattern card, tape measure
      ├─ texSpools.js           wound thread, turned wood, burgundy silk
      ├─ texTicket.js           letterpress fitting ticket
      ├─ forms.js               fontsReady, clipboard, FNV-1a fitting code, mailto + request text, date helpers
      └─ audio.js               opt-in Web Audio (snip, lamp click, cloth brush)
```

Window hooks used by the harness: `window.__tailorDebug.get()` (state snapshot: view, swatch, lamp, cover, flips, snip, shearsDeg, camera, overlay rect, ctx counters, settled), `.point(name)` (`book | shears | pattern | spools | ticket | swatch` → screen px), `.stage` (the TailorStage instance), `.setDossier(i)`, `.openGuide()`.

---

## 8. Build & deploy

```sh
export PATH="/workspace/tools/node-v20.18.1-linux-x64/bin:$PATH"
cd templates/desk-tailor-henri-nextjs
npx next build                    # static export → out/
cd /workspace/tailor-verify
python3 deploy.py                 # POST out/ to https://codesandbox.io/api/v1/sandboxes/define?json=1 → deploy.json
DELIVER=desktop ./run.sh deliver-shots.mjs   # downloads/desk-tailor-*.png from the live URL
DELIVER=mobile  ./run.sh deliver-shots.mjs
```

Re-fetch fonts: `python3 /workspace/tailor-work/fetch_fonts.py` (Google Fonts → latin WOFF2 data URIs in `app/fonts.css`).

---

## 9. Customising

| Change | Where |
| --- | --- |
| Persona, email, code prefix | `app/data/content.js` → `PERSON` (also `app/lib/forms.js` email/`code` uses `PERSON`) |
| Cloths, commissions, copy, prices, measurements | `app/data/content.js` → `SWATCHES`, `PROCESS`, `ATELIER`, `FITTING`, `GUIDE` |
| Palette / tokens | `app/styles/desk.css` `:root` + `app/lib/scene.js` materials + `PALETTE` in `content.js` |
| Weave look per swatch | `SWATCHES[i].pattern` (`houndstooth | herringbone | flannel | pinstripe | mohair | velvet`) and `colA / colB`; weave functions in `app/lib/texBook.js` |
| Prop positions (landscape / portrait) | `app/lib/layout.js` → `LAYOUT.props.land` / `.port` |
| Zoom frames & overlay anchors | `app/lib/layout.js` → `viewFrame()` |
| Snip timing / lamp mood | `snipEnv()` and `MOOD` in `app/lib/stage.js` |
| Copy for search / SEO | `app/layout.js` metadata keywords, this README |

---

## 10. Search keywords, synonyms & typo aliases (typo-tolerant)

**Template / series:** template 171 · template #171 · build 171 · desk 171 · tailor desk 171 · Desk #7 of 10 · 10-Desk Interactive 3D Series · nextjs 3d desk · tactile 3D desk portfolio · top-down 3D desk · interactive cutting table · bespoke tailor portfolio template · fashion atelier desk · couture desk · Savile Row alternative · French tailoring · Lyon tailor · menswear patternmaker portfolio · tailor website template · clothier portfolio.

**Profession & craft:** tailor · bespoke tailor · master tailor · cutter · coatmaker · trouser maker · patternmaker · menswear patternmaker · bespoke suit · dinner jacket · smoking jacket · overcoat · field jacket · blazer · two-piece suit · cloth merchant · draper · modiste · atelier de tailleur · tailleur · couturier · coupeur · mesure sur mesure · made to measure · made-to-measure vs bespoke · hand-basted · pad-stitched canvas · horsehair canvas · pick stitching · buttonholes · three fittings · last maker · wool baize cutting table · tailor's chalk · tailor's shears · nickel shears · shears snip · fitting lamp · evening lamp · showroom daylight · yardstick · tape measure · brass spool tray · thread spools · silk lining · pincushion · horn buttons · yardage.

**Cloths & weaves:** houndstooth · dogtooth · herringbone · chevron · brushed flannel · flannel · chalk pinstripe · pinstripe · pin stripe · mohair · fresco · mohair fresco · velvet · silk-pile velvet · cashmere · worsted wool · Super 150s · selvedge · swatch book · fabric swatch book · cloth swatches · swatch deck · sample book · cloth book · Échantillons de tissus · tissue samples.

**Components & features:** garment dossier dialog · swatch flip · page turn spring · hinged book cover · endpaper · ex libris · mill label · measurement & price guide · printable guide · print stylesheet · fitting ticket · rubber stamp · letterpress ticket · book a fitting form · fitting request · mailto draft · copy email · copy request · receipt code HD-26 · form validation · roving/anchored overlay sheet · container query sheet · process timeline · atelier history · press quotes · timeline 1972–2026 · reduced motion · no-WebGL fallback · screen-reader mirror · self-hosted fonts · render on demand · WebGL context-loss recovery · CSSOM craft audit.

**Place & brand words:** Henri Delacroix · Henri Delacroix Lyon · Atelier Henri Delacroix · Rue du Garet · 14 rue du Garet · 69001 Lyon · Presqu'île · Croix-Rousse · Fourvière · Bellecour · Opéra de Lyon · Place de la Comédie · Roanne · Elbeuf · Tarare · Huddersfield · Como · Amboise · Naples · Maison & Mesure · Le Tissu · The Mercury Cut · Vauquelin & Fils · Tissages Rolland · Filature des Monts · Broadhead & Co. · Tessitura Alta Brianza · Velours Delorme.

**Common misspellings & typos (all should find this template):** tailor → tailer, taylor, taillor, tailr, talor, tatlor, tialor, taior, taior, tallor, tailer · cutting → cuting, cuttingg, cuttign, cukting, cuting table · table → tabel, tabe, tabl, tble · shears → sheers, shears', sheres, sheres, shers, shairs, sciccors, scissors · swatch → swach, swatchs, swatc, swatsh, swatchbook · houndstooth → houndstoth, houndstooth, hound tooth, houndstuth, dogstooth, dog tooth · herringbone → herring bone, heringbone, herringborn, herringbow · pinstripe → pin stripe, pinstipe, pinstrype, pinestripe · mohair → mohiar, mohare, mhire, mohair fresco · velvet → velvit, velvent, velvett · bespoke → bespke, bespoke tailor, bespoke taylor · atelier → atellier, ateleir, atelierr, attelier · boutique → butique · dossier → dosier, docier, dossiere · fitting → fiting, fittign, fittingg, fitting ticket · ticket → tikcet, tickett, tiket · measurement → measurment, mesurement, measure guide · manila → manilla, manilla card, manila pattern · linen → linnen · burgundy → burgandy, burguny, borgundy · gold → gould, gold foil · nickel → nickle, nicle · chalk → chawk, chulk · France → Franch, Fance · Lyon → Leon, Lyone, Lion, Lyon France · template → tempalte, templat, templete · portfolio → portfolo, portfoloi, portfolie · 3D → 3d, 3-D, 3D desk · nextjs → next js, next.js 15, nextjs15 · threejs → three js, three.js r170 · react 19 → react19.

**What people might ask for (long-tail intents):** "tailor portfolio website template", "bespoke tailor interactive website", "fabric swatch book interactive 3D", "3D desk with fabric swatches", "tailoring atelier website nextjs", "book a fitting form template", "measurement and price guide printable", "garment dossier dialog", "herringbone houndstooth pinstripe velvet swatch textures", "shears lamp toggle 3D", "desk #7 tailor template", "template 171 tailor", "Henri Delacroix portfolio".

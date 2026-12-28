# Dr. Marcus Sterling — Professional / Consultant Portfolio

> **Category tag: `Professional / Consultant Portfolio`** (also indexed as: practitioner portfolio, consultant portfolio, advisory-practice portfolio, chartered-engineer portfolio, expert-witness portfolio, facade-consultant portfolio, single-page consultant site)
>
> A real, usable single-page **Professional / Practitioner** portfolio for **Dr. Marcus Sterling — Principal Facade & Structural Consultant** (`Sterling Facade & Structure`). Built with **Vue 3.5 + Vite 5.4 + Three.js**.
>
> **THE HERO IS A LIVE THREE.JS WEBGL MODEL** — an interactive architectural **diagrid facade structural model** (400 structural members, 192 glass panels, 12 floor plates) that orbits under pointer drag, rotates and dollies with page scroll, and switches live between **Wireframe**, **Stress Heatmap** and **Glass Cladding** views. There is **no background photo + cutout + 6-plate grid formula** anywhere on this page: the hero contains **zero `<img>` elements**.

| | |
|---|---|
| **Live preview** | https://lmrmyn.csb.app/ (CodeSandbox sandbox id `lmrmyn`, static template) |
| **Category** | Professional / Consultant Portfolio — *not* a generic landing page, agency site or photo-led template |
| **Profession** | Principal Facade & Structural Consultant (chartered structural engineer, facade advisory, forensic expert witness) |
| **Stack** | Vue 3.5 SFCs · Vite 5.4 · Three.js r170 (WebGLRenderer, InstancedMesh, custom GLSL glass shader) · zero runtime UI libraries |
| **Palette** | Abyssal Navy `#050A14` · Electric Amber `#F59E0B` · Platinum `#F8FAFC` · Cool Pewter `#94A3B8` |
| **Type** | Bricolage Grotesque · Hanken Grotesk · Instrument Serif · JetBrains Mono — self-hosted WOFF2, inlined as data URIs, **zero Google Fonts / CDN requests** |
| **Interactions** | Blueprint preloader · glassmorphic sticky nav with sliding active-section indicator · full-screen kinetic overlay menu · radial spotlight cursor · horizontal scroll-driven pinned commission gallery (drag / wheel / keys / filters) · clip-path curtain photo reveals · split-text line-by-line scroll choreography · two `<dialog>` systems (technical sheet, consultation booking) · clean 2-line footer |
| **Verification** | **757 / 757 checks passed · 0 failed** on the live csb.app URL across `1440×900`, `390×844`, `844×390`, `prefers-reduced-motion` (0 px overflow, 0 app errors, Zero-CLS < 0.01, Hover-Delta on every interactive surface) |
| **Screenshots** | `downloads/marcus-sterling-professional-live.png` (1440×900 live hero) · `downloads/marcus-sterling-professional-sections.png` (labelled contact sheet of 8 live sections) |
| **Build** | `npm install && npm run build` → `dist/` (~1.67 MB JS + ~487 KB CSS, photos as local WebP, fonts as data URIs) |

> **Fictional sample content.** Dr. Marcus Sterling, Sterling Facade & Structure, every commission, figure, endorsement and registration number is illustrative demo data written for this template. Nothing on the page is a real person or real engineering record. Replace the data in `src/data/practice.js` with your own.

---

## 1. What makes this a usable **Professional / Consultant Portfolio**

A practitioner site has to do four jobs: prove authority, explain how to hire you, show work that survives technical scrutiny, and take an enquiry. Every section here exists for one of those jobs, and every control works.

| # | Section (id) | Job | What is actually inside |
|---|---|---|---|
| 1 | **Hero** (`#top`) | Authority in one screen | Real-time Three.js diagrid model + live **MODEL VIEW** deck (Wireframe / Stress Heatmap / Glass Cladding), utilisation legend with computed peak member, hero copy, "Advisory Services" and "Book Consultation" CTAs, availability line, four career stats (19 yrs · 240+ reviews · 41 expert reports · 3 jurisdictions), sheet strip (`MS-2026/01 · DIAGRID FACADE STUDY · TOWER MS-01 · 16 COLUMNS · 12 STOREYS · 192 DIAGONALS · 208 RING BEAMS`) |
| 2 | **Chartered Credentials & Licences** (`#credentials`) | Prove the right to sign | 4 live registrations (`CEng` Chartered Engineer (Structural · Engineering Council UK / IStructE), `FIStructE` Fellow (elected 2019), `P.Eng` Professional Engineer (Structural · PEO Ontario), `CBEng` Chartered Building Engineer (Chartered Association of Building Engineers)), verification chips, £10 m indemnity line, credential card (`CEng·FIStructE · REG. 2008147 · VERIFIED 2026`), scale-model study photo behind a clip-path curtain, admitted-jurisdictions board list |
| 3 | **Advisory Service Models** (`#services`) | Explain how to engage | 3 engagement models — **Peer Review & Audit**, **Facade Engineering Advisory**, **Forensic & Expert Witness** — each with scope narration, 4 scope items, 4 deliverables chips, fee/engagement mode, and a "Request this engagement" CTA that opens the consultation dialog **pre-filled with that engagement type**. 3 engagement principles listed below |
| 4 | **Selected Commissions** (`#commissions`) | Show technical depth | Horizontal scroll-driven gallery of **6 commissions** (Alder Wharf Tower, Harrow Viaduct, Meridian Atrium, Lumen Hall, Northgate Terraces, Cobalt Pier) with category chips + live counts (**All 6 · Envelope 3 · Structures 2 · Forensic 1**), sector / scale line, blurb, two hard metrics per project, and an **"Open technical sheet"** `<dialog>` with client sector, span/load, code standard, outcome, 3 findings, 3 measured results and the project plate |
| 5 | **Speaking & Publications** (`#speaking`) | Public voice & peer endorsement | Keynote talks list (2024–2026), papers/plates list, 2 photo plates with curtain reveals, 3 client endorsements with role/company, logos-free typographic credibility |
| 6 | **Closing band — enquiries** | Convert | "Bring the drawing. We will read the joints." — 5 practice facts (Practice, Principal, Email `mailto:office@sterlingfacade.example`, Admitted in, Response), "Book Consultation" + "Email the practice" CTAs over a photo behind a curtain reveal |
| 7 | **Footer** | Close cleanly | Exactly **two lines**: line 1 = brand mark + 4 section links + "Back to top ↑"; line 2 = single colophon (fictional disclaimer · Pexels photography credit · SIL Open Font Licence 1.1) |
| — | **Dialogs** | Working transactions | `CommissionDialog` (`dialog.sheet`) — 6 technical sheets with Previous / Next, ← → arrow keys, counter `01 / 06`, Escape / X / backdrop close. `ConsultationDialog` (`dialog.consult`) — full validation matrix, summary alert (`role="alert"`), live character counter, success state with `MS-YY-NNNN` reference, Edit-request, reopen-resets, demo notice ("nothing was sent") |

Nothing is decorative-only: every chip, arrow, dot, toggle and CTA maps to a tested handler.

---

## 2. Hero architecture — real Three.js WebGL diagrid facade (no photo-cutout formula)

**File:** `src/three/diagrid.js` — `createDiagridHero({ canvas, stage, reducedMotion, onReadout, onPeak }) → { api, dispose }`
**Vue host:** `src/components/HeroStage.vue` · **Styles:** `src/styles/hero.css`

### 2.1 Scene inventory

| Element | Count | Implementation |
|---|---|---|
| Diagrid members | **400** (192 diagonals + 208 ring beams) | One `InstancedMesh` of unit cylinders, per-instance colour buffer, 16 columns × 12 storeys, slight taper (column radius narrows with height) |
| Structural nodes | **208** | `InstancedMesh` of octahedra, per-instance colour |
| Glass cladding panels | **192** | Custom `ShaderMaterial` Fresnel/irradiance glass quad per bay, uniform-driven `uOpacity` (0 in Wireframe / Stress, 1 in Glass) |
| Floor plates | **12** | Dark plates with amber emissive rims every 4th storey |
| Crown | 1 mast + beacon light + halo sprite | Amber crown beacon at the roof ring |
| Drawing-sheet ground | `GridHelper` + 3 concentric amber rings + 48 radial ticks | Technical-drawing datum under the tower |
| Lighting | Hemisphere + 2 directional | Only used by plate/glass materials; wireframe is unlit `MeshBasicMaterial` |

Model space: `SHEET MS-2026/01 — DIAGRID FACADE STUDY · TOWER MS-01 · 16 COLUMNS · 12 STOREYS · 192 DIAGONALS · 208 RING BEAMS`.
`window.__sterling3d` exposes `{ info, peak, sample(), mode, yaw, yawUser, pitch, scrollP, frames, drags, glassMix }` for verification (and as a hook for remixes).

### 2.2 Three live view modes (clickable buttons in the **MODEL VIEW** deck)

| Mode | Button label | What changes in the WebGL scene |
|---|---|---|
| **Wireframe** (default) | `01 Wireframe · Load path & diagrid geometry` | Amber load-path members glowing on Abyssal Navy, bright nodes, amber floor rims, glass hidden, additive glow pass on |
| **Stress Heatmap** | `02 Stress Heatmap · Utilisation ratio: gravity + wind` | Per-member utilisation colour ramp (deep blue → cyan → amber → orange → red), deterministic stress solver: gravity axial + windward bending envelope + K-factor concentration at transfer levels; legend bar with `0.00 — UTILISATION · G+W — 1.00` and computed peak **`PEAK 0.95 · D-097 · L07 WINDWARD`** |
| **Glass Cladding** | `03 Glass Cladding · Unitised triple-silver IGU` | Steel-grey frame + 192 translucent blue glass panels (Fresnel shader fades glass to near-invisible at grazing angles), plate floors and amber rims revealed, wireframe glow off |

Mode switches cross-fade colours and glass opacity over ~3–4 frames using a time-based blend (`blendT`, `easeOutCubic`), so the transition completes in the same wall-clock time regardless of frame rate. `aria-pressed` follows the active button; the stress legend only appears in Stress Heatmap.

### 2.3 Interaction model

- **Pointer drag** on the canvas orbits the model: `pointerdown → setPointerCapture → pointermove` maps `dx` to `yawUser` (0.0078 rad/px) and `dy` to camera pitch (clamped −0.15 … +0.55 rad), with release inertia (`spin`, exponential decay `e^{-2.6t}`). `touch-action: none` so touch drag works on phones.
- **Page scroll coupling** (disabled under `prefers-reduced-motion`): scrolling through the hero maps `scrollP = clamp(scrollY / (0.85 × heroHeight))` to +1.25 rad yaw offset and a dolly-in of the camera, so the tower turns and steps forward as you leave the hero.
- **Idle auto-orbit** at 0.085 rad/s; pauses when the hero is off-screen (`IntersectionObserver`), when the tab is hidden, and while a modal dialog or the overlay menu locks the body (`MutationObserver` on `body` classes). Resumes on close.
- **Live readout** in the deck header (`YAW 035° · PITCH +3.4°`) updates in step with the model.

### 2.4 Framing, resilience, reduced motion

- **Camera framing**: wide (`fitH 21, camZ 33, lookX −4.35, lookY 1.05, camY 3.4`) and narrow (`fitH 16.6, camZ 29.5, lookY 0.85, camY 2.5`), re-fitted on resize. The canvas is opaque navy (`alpha: false`, clear `#050A14`) and the CSS blueprint grid/glows sit above it (`z-index` layering), which keeps presentation cheap in software rasterisers.
- **Fallback**: if a WebGL context cannot be created, `HeroStage` renders an inline SVG diagrid elevation instead of a blank panel.
- **Context loss**: `webglcontextlost` is handled and the frame loop is cancelled in `dispose()`.
- **`prefers-reduced-motion: reduce`**: the scene renders **one static frame** (no loop, no auto-orbit, no scroll coupling, camera ignores scroll) and still responds to the three view buttons (instant switch, one render each) and to manual drag (user-initiated). No CSS transitions/animations run (see §9).
- **Software rasteriser (headless CI / no GPU)**: detected via `WEBGL_debug_renderer_info`; when `SwiftShader`/`llvmpipe` is reported the engine sets `html.soft-gl` (CSS swaps backdrop-filter blurs for opaque glass panels), hides the additive glow pass, caps to ~24 fps, and renders the canvas at 0.78 DPR. Real GPUs run the full-quality path untouched.

---

## 3. Distinct effects vocabulary

| Effect | Where | How it is built | Reduced motion |
|---|---|---|---|
| **Blueprint-line preloader** | `src/components/Preloader.vue` | Full-screen navy sheet with generated diagrid-elevation SVG paths animated by `stroke-dashoffset` (`pathLength="1"`, 0.36 s draw with staggered delays ≤ 276 ms), sheet metadata labels and an amber progress hairline. Visible ≈ 0.7–1.1 s, then a clip-path wipe out and unmount | Preloader is **never mounted** (`v-if="showPreloader = !reduceInitial"`) |
| **Glassmorphic sticky navbar + sliding indicator** | `SiteHeader.vue` · `header.css` | Fixed bar, `backdrop-filter: blur()` over a translucent navy; scroll-progress hairline; active section link gets `aria-current="true"` + `.is-active`; a 2 px amber indicator `.hd__ind` is positioned from `offsetLeft/offsetWidth` and slides between links with `transition: transform .48s, width .48s`; appears only when a section is active (hidden over the hero) | Transitions disabled; indicator jumps instantly |
| **Full-screen kinetic overlay menu** | `SiteHeader.vue` (Teleport `#overlay-menu`) | `role="dialog" aria-modal="true"`, 4 numbered giant links whose words rise through a clip mask (`menuRise .78s` staggered 70 ms), descriptions, arrow, ticker strip (infinite marquee), facts row and "Book a consultation" CTA. Opens with a clip-path curtain (`menu-enter/leave`), body gets `.no-scroll`, focus moves to Close, **Tab is trapped**, Escape / Close / link / CTA all close it and return focus to the menu button, then smooth-scroll to the target | Instant open/close (transition-duration ≈ 0) |
| **Spotlight / radial-illumination cursor** | `SpotlightCursor.vue` | Fixed layer (`z-index 70`, `pointer-events: none`, `contain: strict`) with a `mix-blend-mode: screen` radial glow (560 px, amber-tinted) that follows the pointer through CSS vars `--sx / --sy`, plus a small ring dot. Reads `closest('[data-zone]')`: over light sections (`data-zone="light"`, i.e. Credentials) it adds `.is-light` and the glow fades out; over interactive elements it adds `.is-link` | Disabled (`display: none`) |
| **Horizontal scroll-driven commission gallery** | `CommissionsSection.vue` · `commissions.css` | Desktop & portrait phones: the section's height is `innerHeight + maxX` and an inner `position: sticky; top: 0` viewport pins for the length of the track; `window.scrollY` maps linearly to `translate3d(-p·maxX)` on the 6-card rail, driving a progress bar, active card ring, and a `01 / 06 — Alder Wharf Tower` counter. Inputs: **wheel Δx**, **pointer drag** (mouse/pen/touch with capture + click suppression), **Prev/Next buttons** (smooth scroll), **← → keys**, **filter chips** (re-measure + height recompute). Short landscape (≤ 560 px tall) and reduced-motion use a **native horizontal snap rail** (`scroll-snap-type: x mandatory`, nearest-card counter, same Prev/Next/keys) | Rail mode (no pinning, no smooth scroll) |
| **Clip-path curtain photo reveals** | `.curtain` in `base.css`, applied to credential figure, voice plates, all 6 commission card media and the closing band photo | `clip-path: inset(0 100% 0 0)` (or `inset(0 0 0 100%)` with `.curtain--r`) wipes to `inset(0)` over 0.9 s while the image inside settles from `scale(1.14)` to `1`. Observed through an **unclipped parent host** because Chromium reports an empty intersection rect for clip-path elements, with a rAF scroll sweep as a second net | Always revealed (no clip) |
| **Split-text line-by-line scroll choreography** | `SplitText.vue`, used for all 5 section headings (`cred-title`, `svc-title`, `comm-title`, `voice-title`, `closing-title`) | Each word renders inside `.split__w > .split__i`; a measuring pass groups words into visual lines (top-offset jump > ½ line box) and writes `--line` / `--wi` per word. When the heading enters the viewport (`IntersectionObserver`, threshold 0.12), `.is-in` releases each word with `transition-delay: calc(var(--line) * 92ms + 70ms)` — line 1 rises, then line 2, etc. The heading keeps its full text as `aria-label` while the masked spans are `aria-hidden`; re-measures on `ResizeObserver`, `fonts.ready`, `load` and timers so wrapping changes never desynchronise the delays | Rendered statically revealed, no transform |

---

## 4. Palette, typography & design tokens

### 4.1 Palette — Abyssal Navy / Electric Amber (a dark, cool engineering-sheet system)

| Token | Value | Role |
|---|---|---|
| `--navy-950` / page | `#050A14` (**Abyssal Navy**) | Page + hero canvas ground, dark sections |
| surfaces | `#081020`, `#0B1526`, `rgba(248,250,252,.03–.06)` | Glass panels, cards, fields |
| `--amber` | `#F59E0B` (**Electric Amber**) | Primary accent, CTAs, diagrid wireframe, active states |
| `--amber-bright` | `#FBBF24` | Hover text, italics, heatmap highlight |
| `--platinum` | `#F8FAFC` (**Platinum**) | Headlines on dark; **light Credentials section background** (inverted zone) |
| `--pewter` | `#94A3B8` (**Cool Pewter**) | Secondary text on dark; body text is `#C3CEDD` |
| ink (on light) | `#0B1526` / `#475569` | Credentials section text |

The palette is a strict **60-30-10** dark system (navy ≈ 60 %, slate surfaces + platinum text ≈ 30 %, amber ≈ 10 %) with one deliberate **inverted Platinum section** (Credentials) so the page breathes and the spotlight cursor has something to fade across. No warm cream / bone / terracotta anywhere.

### 4.2 Typography — self-hosted WOFF2, zero CDN

Declared in `src/assets/fonts.css`, every face inlined as a base64 data URI (so the static bundle is fully self-contained and **no Google Fonts or CDN request is made at runtime**):

| Family | Weights | Role |
|---|---|---|
| **Bricolage Grotesque** | variable 400–800, optical size | Display headlines (`DR. MARCUS STERLING.`, section titles), buttons |
| **Hanken Grotesk** | variable 400–700 roman + italic | Body copy, nav, forms, captions |
| **Instrument Serif** | italic 400 | Accent italic words (`Facade & Structural`, `had to hold.`, `Said out loud.`) |
| **JetBrains Mono** | 500–600 | Kickers, meta rows, sheet labels, counters, mono stats |

Type scale uses `clamp()` throughout; the hero H1 is `clamp(58px, 6.75vw, 104px)` desktop / compact in landscape (`≈ 38.8 px` at 844×390).

### 4.3 Shape & motion tokens

- Radii: `--radius: 3px` (technical drawing, nearly square), buttons 3 px, dialog corners 4 px, pills only for status dots.
- Borders are 1 px hairline `rgba(148,163,184,.22–.36)`; amber borders mark active/hover.
- Easing: `--ease: cubic-bezier(.2,.8,.2,1)`; durations 0.25–0.48 s micro, 0.9 s reveals, 1.2 s hero entrance.

---

## 5. Source map

```
templates/marcus-sterling-professional-vue/
├── index.html                     meta, title, inline SVG favicon, module entry
├── package.json                   vue 3.5 · three 0.170 · vite 5.4 · @vitejs/plugin-vue
├── vite.config.js                 base './' (works from csb.app), single bundle
├── README.md
├── dist/                          production build (index.html + assets/index-*.js + assets/style-*.css)
└── src/
    ├── main.js                    createApp + fonts-ready guard (Zero-CLS)
    ├── App.vue                    section order, Preloader, reveal IO + rAF sweep, dialogs state
    ├── data/practice.js           ALL content: PROFILE, NAV, HERO_MODEL, MODEL_MODES, HERO_STATS,
    │                              SERVICES, COMMISSIONS (6), VOICE, CLOSING, PHOTO_SOURCES
    ├── three/diagrid.js           Three.js diagrid engine (scene, stress solver, modes, drag, scroll, sample())
    ├── components/
    │   ├── Preloader.vue          blueprint SVG draw + wipe
    │   ├── SiteHeader.vue         glass nav, sliding indicator, kinetic overlay menu, focus trap
    │   ├── SpotlightCursor.vue    radial illumination cursor (dark zones)
    │   ├── HeroStage.vue          hero layout, mode deck, legend, WebGL host + SVG fallback
    │   ├── SplitText.vue          words → lines → scroll-choreographed reveal
    │   ├── CredentialsSection.vue light Platinum zone, registrations, figure, boards
    │   ├── ServicesSection.vue    3 advisory models + principles
    │   ├── CommissionsSection.vue pinned horizontal gallery, drag/wheel/keys/filters, rail fallback
    │   ├── CommissionDialog.vue   <dialog.sheet> technical sheet 01–06
    │   ├── ConsultationDialog.vue <dialog.consult> booking form + validation + success state
    │   ├── VoiceSection.vue       speaking, publications, endorsements, 2 curtain plates
    │   └── ClosingBand.vue        enquiry band + two-line footer
    ├── styles/
    │   ├── base.css               tokens, reset, type, buttons, .curtain, .split, fonts-ready guard, reduced-motion
    │   ├── header.css             glass header, indicator, overlay menu, soft-gl fallback
    │   ├── hero.css               hero layout, deck, floor HUD, responsive, soft-gl fallback
    │   ├── credentials.css        light zone
    │   ├── services.css           service cards
    │   ├── commissions.css        pinned gallery / rail, cards, filters, footer controls
    │   ├── voice.css              speaking, publications, endorsements
    │   ├── closing.css            closing band, footer, dialogs-adjacent bits
    │   ├── dialogs.css            sheet + consult dialogs
    │   └── ... (split/spot hairline rules live in their SFCs or base.css)
    └── assets/
        ├── fonts.css              4 families, base64 WOFF2 data URIs
        └── photos/*.webp          10 optimised Pexels plates (local WebP, ~40–130 KB each)
```

---

## 6. Content data model (`src/data/practice.js`)

Everything editable lives in one file:

- **`PROFILE`** — name, practice, role, credentials line, long credentials, cities, email `office@sterlingfacade.example`, established 2007, availability `Two commission slots open for Q1 2027`, indemnity, board memberships.
- **`NAV`** — `[{ id:'credentials', label:'Credentials', desc:'Charters, licences & boards' }, { id:'services', … }, { id:'commissions', … }, { id:'speaking', … }]` (used by header links, sliding indicator, overlay menu, footer and scroll-spy).
- **`HERO_MODEL`** — sheet no., spec line (`16 COLUMNS · 12 STOREYS · 192 DIAGONALS · 208 RING BEAMS`), cities strip.
- **`MODEL_MODES`** — `wireframe`, `stress`, `glass` (num, label, sub, aria label).
- **`HERO_STATS`** — 19 yrs in independent practice · 240+ facade & structural reviews · 41 expert reports issued · 3 admitted jurisdictions.
- **`SERVICE_TITLES` / services** — `Peer Review & Audit`, `Facade Engineering Advisory`, `Forensic & Expert Witness`; each with kicker, duration, scope paragraph, 4 scope items, 4 deliverable chips, engagement line, CTA label.
- **`COMMISSIONS`** (6) — each: `id`, `ref` (MS-01 … MS-06), `title`, `sector`, `cat` (`envelope` | `structures` | `forensic`), `year`, `city`, metric pairs (`{ label, value }` × 2), `blurb`, technical sheet `spec` (`Client sector`, `Span / load`, `Code standard`), `outcome`, `findings[3]`, `results[3]`, and photo key.

| # | Ref | Commission | Category | Metrics | Photo (Pexels id) |
|---|---|---|---|---|---|
| 01 | MS-01 | Alder Wharf Tower | Envelope | £2.1 m re-clad avoided · AE1200 PA airtight at first test | 1147128 (H&CO) |
| 02 | MS-02 | Harrow Viaduct | Structures | 42 t assessed load · 0 days closed to traffic | 30899971 (Wolfgang Weiser) |
| 03 | MS-03 | Meridian Atrium | Envelope | −38 % solar gain vs baseline · G4 / G4 cassettes passed | 39863285 (Adrien Olichon) |
| 04 | MS-04 | Lumen Hall | Forensic | 11 weeks to settlement · 14 weeks avoided delay | 34025858 (Andre) |
| 05 | MS-05 | Northgate Terraces | Envelope | 92 % retained facade · 820 t carbon saved | 18599613 (Lorenc Memaga) |
| 06 | MS-06 | Cobalt Pier | Structures | 18 m marine span · 60-year chloride life | 38427437 (Michael Li) |

- **`VOICE`** — speaking talks (2026/2025/2024), publications (3), endorsements (3 quotes with name, role, company, project, year).
- **`CLOSING`** — 5 facts, 2 CTAs, mailto.
- **`PHOTO_SOURCES`** — manifest of all 10 photos with Pexels ids, photographers and slot use:

| Key | Pexels photo | Photographer | Used for |
|---|---|---|---|
| `pAlder` | https://www.pexels.com/photo/1147128/ | H&CO | Alder Wharf Tower card |
| `pHarrow` | https://www.pexels.com/photo/30899971/ | Wolfgang Weiser | Harrow Viaduct card |
| `pMeridian` | https://www.pexels.com/photo/39863285/ | Adrien Olichon | Meridian Atrium card |
| `pLumen` | https://www.pexels.com/photo/34025858/ | Andre | Lumen Hall card |
| `pNorthgate` | https://www.pexels.com/photo/18599613/ | Lorenc Memaga | Northgate Terraces card |
| `pCobalt` | https://www.pexels.com/photo/38427437/ | Michael Li | Cobalt Pier card |
| `spTalk` | https://www.pexels.com/photo/29708277/ | Matheus Bertelli | Speaking — keynote plate |
| `mdBlueprint` | https://www.pexels.com/photo/6615235/ | Tima Miroshnichenko | Publications — drawing-desk plate |
| `mdModel` | https://www.pexels.com/photo/6615070/ | Tima Miroshnichenko | Credentials — scale-model plate |
| `ctaNight` | https://www.pexels.com/photo/35014192/ | Dmitriy Ryndin | Closing band — city at night |

All 10 source URLs (`https://images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg?auto=compress&cs=tinysrgb&w=1200&fm=jpg`) were re-checked on delivery day: **10 / 10 HTTP 200, `image/jpeg`**. Photos are shipped locally as optimised WebP in `src/assets/photos/` so the live page makes zero third-party image requests.

---

## 7. Interaction & state map

| Control | Behaviour |
|---|---|
| Header nav links | Smooth scroll to section (`behavior: 'instant'` under reduced motion), scroll-spy updates active link + sliding indicator (hidden over the hero) |
| Header "Book Consultation" | Opens `dialog.consult` with type `General enquiry`; body gets `.modal-open`; focus → `#bk-name` |
| MENU button | Opens `#overlay-menu` (full-screen kinetic overlay, `aria-expanded="true"`, `.no-scroll` on body, focus → Close, Tab trapped between first/last focusable); Escape / Close / scrim-free link click closes, restores focus, unlocks body |
| Hero mode buttons `.hmode` | `setMode('wireframe' | 'stress' | 'glass')`; `aria-pressed` follows; stress legend shows peak member; `window.__sterling3d.sample()` confirms the canvas repaints distinctly per mode |
| Hero canvas pointer | Drag orbits with inertia; scroll rotates + dollies (`scrollP`), ignored under reduced motion |
| Hero "Advisory Services" | Scrolls to `#services` |
| Hero "Book Consultation" | Opens consultation dialog, type `General enquiry` |
| Service card CTA `.svc__btn` | Opens consultation dialog pre-set to that engagement type (`Peer Review & Audit` / `Facade Engineering Advisory` / `Forensic & Expert Witness`) |
| Gallery filter chips | `All commissions 6 · Envelope 3 · Structures 2 · Forensic 1` — filters cards, updates `Showing n of 6`, resets counter `01 / n`, recomputes pinned height (2 visible cards collapse to a static viewport on desktop; 3+ keep a shortened pin), forces reveals on filtered cards |
| Gallery Prev / Next, ← → keys, drag, wheel Δx | Move one card (smooth scroll on pinned, instant on rail), clamp at ends (buttons disable), update bar + counter + active ring |
| "Open technical sheet" on any card | Opens `dialog.sheet` for that commission (works with every filter and both gallery modes); sheet has Prev/Next buttons, ← → arrow keys, X, Escape and backdrop-click close |
| Consultation form | Validates on submit: name ≥ 2 chars, email regex, date must be weekday, ≥ 2 days ahead and ≤ 120 days ahead, brief 20–600 chars with live `n / 600` counter; error summary `role="alert"` ("Please fix N fields"), `aria-invalid` on fields, focus jumps to first invalid field, errors clear live. Valid submit → success panel with reference `MS-YY-NNNN`, request summary and explicit "Demo form — nothing was sent" notice; "Edit request" restores values & focus; Close unlocks body; reopening resets to a blank `General enquiry` form |
| Footer links / Back to top | Scroll to section / top (respects reduced motion) |

---

## 8. Responsive behaviour

| Viewport | Layout notes |
|---|---|
| **1440 × 900 desktop** | Hero = 2-column split: copy left (≈ 46 %), 3D stage right with model deck floating bottom-right above a 72 px floor HUD; pinned horizontal gallery (section 2879 px tall, track travel 1979 px); 3-column service cards; credentials 2-column with figure |
| **390 × 844 mobile** | Hero stacks (copy → canvas → deck → stats), lede hidden at ≤ 600 px so the 3D stage stays above the fold, inline nav replaced by MENU overlay, gallery stays pinned (touch drag scrubs; section ≈ 2716 px) until 2 cards fit, service cards stack, footer row wraps; document scrollWidth 390 = clientWidth 390 (0 px overflow) |
| **844 × 390 landscape** | Hero compacts to copy-left (46 %) + stage-right (42 %); deck narrows to 232 px bottom 52 px; overlay menu compacts paddings; gallery switches to **native snap rail** (section ≈ 417 px, not pinned) because height ≤ 560 px; footer controls get 46 px bottom clearance |
| Breakpoints | 1080 px (gallery type scale, service grid), 960 px (inline nav → overlay menu), 900 px (hero stack), 600 px (mobile hero trim), 560 px + landscape (rail gallery, hero compaction) |

---

## 9. Accessibility & reduced motion

- Single `<h1>` (`DR. MARCUS STERLING.`), one `<h2>` per section; landmarks `header/nav/main/footer`; skip link to `#top`.
- Every visible button and link has a text or `aria-label` name (checked); every `<img>` has `alt` (decorative closing background is `alt=""` inside a labelled band).
- `aria-pressed` on view modes and filter chips (`.is-active` mirrors it for styling), `aria-current="true"` on the active nav link, `aria-expanded` + `aria-controls` on MENU, `role="dialog" aria-modal="true" aria-labelledby` on the overlay menu and both `<dialog>` elements.
- Canvas: `role="img"` with a descriptive `aria-label`; hero also provides text readout/legend for the active view.
- Native `<dialog>.showModal()` gives inert background, focus containment and Escape-to-close; the overlay menu implements its own Tab loop and focus restoration.
- Visible `:focus-visible` styles on all controls; amber focus ring on dark, navy ring on the light credentials zone.
- **`prefers-reduced-motion: reduce`**: preloader skipped; WebGL static single frame (no loop, no auto-orbit, scroll ignored — `scrollP` stays 0); ALL CSS animation/transition durations forced to `0.001ms` via `animation-duration/transition-duration: 0.001ms !important; animation-iteration-count: 1 !important` plus `animation-delay/transition-delay: 0s !important`; split words, curtains and reveals render in final state immediately; gallery uses the native rail; spotlight cursor is `display: none`; programmatic scrolling is instant.

---

## 10. Performance & Zero-CLS engineering

- **Single JS bundle (~1.67 MB, Vue + Three.js tree-shaken) + one CSS file (~487 KB including base64 fonts)**; no runtime font/image CDN calls.
- **Zero-CLS (< 0.01, measured 0 on desktop/mobile/landscape/reduced)**:
  - Font-swap guard: `main.js` adds `html.fonts-ready` when `document.fonts.ready` resolves (1.4 s safety timeout); until then `#app > *:not(.pre)` is `visibility: hidden` so the data-URI face swap never shifts layout, while the preloader stays painted.
  - `CommissionsSection.onMounted` measures **synchronously before first paint** and reserves `height = innerHeight + maxX` on the pinned section, so the page height never jumps when the gallery mounts; a `nextTick` + `ResizeObserver` + `fonts.ready` re-measure keeps it exact on resize.
  - All images carry intrinsic `width`/`height` attributes; the hero uses a fixed-ratio canvas stage.
- **Idle & offscreen discipline**: WebGL loop stops when the hero leaves the viewport, when the tab is hidden, and while a modal/menu locks the page; `SpotlightCursor` runs its lerp only while the pointer has moved recently (`is-on`).
- **Software-GL fallback** (`html.soft-gl`): backdrop blurs swapped for opaque glass, glow pass off, ~24 fps cap, 0.78 canvas DPR — keeps headless/SwiftShader rendering interactive.
- **Images** are local WebP plates (40–130 KB), lazy-decoded off the main thread.

---

## 11. Verification summary (live URL, headless Chromium + SwiftShader WebGL)

**Target:** https://lmrmyn.csb.app/ (final build) — report: `marcus-sterling-verify/verify-live.json`, log: `marcus-sterling-verify/verify-live.log`.

| Config | Viewport | Total | Failed |
|---|---|---|---|
| `desktop` | 1440 × 900 | 200 | **0** |
| `mobile` | 390 × 844 | 189 | **0** |
| `landscape` | 844 × 390 | 180 | **0** |
| `reduced` | 1440 × 900, `prefers-reduced-motion: reduce` | 188 | **0** |
| **Total** | | **757** | **0** |

Local dist preview before deployment also passed **757 / 757** (`verify-local.json`).

**What the suite asserts** (`marcus-sterling-verify/verify.mjs`, 5 phases × 4 configs):

1. **boot** — exact title `Dr. Marcus Sterling — Principal Facade & Structural Consultant`, `lang="en"`, single `<h1>` with DR. MARCUS + STERLING, fixed glass header (backdrop-blur rule present; opaque-glass variant under soft-GL), 4 font families loaded, reduced-motion media match, **preloader shown then removed (visible 0.42–1.9 s) or never mounted under reduced motion**, hero has **0 `<img>`** (no bg photo / cutout legacy elements), canvas present/sized/labelled, Three.js scene inventory (`members 400 · diagonals 192 · rings 208 · nodes 208 · panels 192`), `sample()` readPixels paints real pixels (≥ 4 of 64 blocks lit, sum > 600), render loop animating (≥ 2 frames / 0.7 s) or idle under reduced motion, **0 px horizontal overflow** (documentElement + unclipped element audit), scroll-through: all `.reveal` and `.curtain` fired, all images loaded (≥ 10), **Zero-CLS < 0.01**, header state restored at top, no dialogs open, body unlocked, every visible button/link named, every image has `alt`, 0 app errors.
2. **nav-hero** — desktop nav links; indicator exists with transform+width transition, hidden over hero; header `is-scrolled` glass state; scroll-spy through `credentials → services → commissions → speaking`: `aria-current`, `.is-active`, indicator **seated under each link (dx/dw ≤ 2 px)** with ≥ 3 distinct positions; overlay menu (dialog role, 4 links + ticker + CTA + 3 facts, scroll lock, aria-expanded, focus on Close, kinetic words settled, Hover-Delta on link & menu button); link navigates & closes & returns focus; Escape and Close button close; menu CTA opens booking dialog typed `General enquiry`; closing it leaves body unlocked; hero copy/credentials line/CTAs/stats/mode buttons; default Wireframe; **Stress Heatmap** button → engine mode + aria-pressed + legend gradient/scale/peak `PEAK 0.95 · D-097 · L07 WINDWARD` + canvas pixels differ from wireframe; **Glass Cladding** → glassMix > 0.88, legend gone, pixels differ; back to Wireframe; **pointer drag** orbits yaw > 0.4 rad & increments drags; **scroll** → `scrollP` 0.3–0.75 and yaw advances (reduced: `scrollP` stays 0); hero CTAs; Hover-Delta on both hero CTAs, inactive view mode, nav link, brand.
3. **services-commissions** — 5 SplitText headings: split words, `--line` matches measured visual rows, words settle to rest, aria-label preserved, ≥ 5 total lines; 3 service cards (titles, 4 scope, 4 chips, CTA), 3 principles, each CTA pre-sets the dialog type, Hover-Delta on card & button; gallery mode pinned vs rail, 4 chips with counts, 6 titles; **pinned**: sticky viewport, secH > vh + 800, start `01 / 06` bar ≈ 0; 50 % scroll → track −0.5·maxX & `03 / 06 — Meridian Atrium` & bar 50; 100 % → `06 / 06 — Cobalt Pier`, Next disabled; Prev → `05 / 06`; Next → `02 / 06` bar 20; **drag** scrubs ≈ 300 px; **horizontal wheel** Δx scrubs; **rail** (landscape/reduced): static, overflow-x, Next advances & counter, end → Cobalt Pier & bar 100; Hover-Delta on chip, card, technical-sheet button, next button; **filters** Envelope/Structures/Forensic/All: titles, count text, aria-pressed, counter reset, pinned height recompute/collapse, curtains revealed; all 6 images loaded & revealed; **all 6 technical sheets** open with the right title, counter, spec labels (`Client sector / Span / load / Code standard`), outcome, 3 findings, 3 results, loaded plate; arrow keys & Prev/Next buttons navigate; Hover-Delta on sheet nav & close; backdrop click closes + unlocks; 0 app errors.
4. **consult** — closing CTA opens dialog; 4 engagement types, 4 jurisdictions, 4 slots (09:00/11:00/14:00/16:00), min/max date window, required fields; empty submit → 4 errors + role=alert summary + focus to `#bk-name`; 1-char name rejected; malformed email rejected & cleared live; weekend rejected (`Monday to Friday`), tomorrow rejected (`at least two days ahead`), +140 days rejected (`within the next 120 days`), valid Wednesday accepted; brief counter live (`9 / 600`, exact match), short brief rejected (`at least 20 characters`); valid submit → `Request logged.`, reference `MS-YY-NNNN`, summary includes type/name/email/jurisdiction/slot, demo notice; Edit request restores values & focus; resubmit succeeds; Close unlocks; reopen resets blank General enquiry; Escape closes; 0 app errors.
5. **closing** — title (split aria-label), 5 facts, 2 CTAs, photo loaded behind an `is-in` curtain, mailto link, Hover-Delta on Book & email; footer **exactly two lines** (`ft__row` + `ft__line`, no legacy legal block), 4 links + brand + back-to-top, colophon states fictional + Pexels + SIL Open Font Licence; Hover-Delta on link & back-to-top; footer "Speaking" scrolls to section; Back to top → scrollY 0; **spotlight cursor** fixed/pointer-events none/on/non-light, `--sx/--sy` follow the pointer, screen blend, glow opacity 1; over the light Credentials zone `is-light` and glow opacity 0 (reduced: display none); 0 app errors.

**Screenshots (captured from the live URL):**
`downloads/marcus-sterling-professional-live.png` (1440×900 hero, Wireframe view) · `downloads/marcus-sterling-professional-sections.png` (1440×900 × 8 labelled live sections: hero Wireframe, hero Stress Heatmap, Credentials, Services, Commissions start, Commissions mid-scroll, Speaking, Closing + footer).

**Re-run:**
```bash
cd marcus-sterling-verify
# live (default BASE https://lmrmyn.csb.app/ via URL=), one shell call per chunk to stay inside timeouts
URL=https://lmrmyn.csb.app/ TAG=live CFG_FILTER=desktop PHASE_FILTER=nav-hero,consult,closing ./run.sh verify.mjs
URL=https://lmrmyn.csb.app/ TAG=live CFG_FILTER=desktop PHASE_FILTER=boot,services-commissions MERGE=1 ./run.sh verify.mjs
# local dist preview on http://127.0.0.1:4491/ (run.sh starts serve.mjs automatically)
CFG_FILTER=desktop ./run.sh verify.mjs
```
Report JSON/log are written to `marcus-sterling-verify/verify-<TAG>.json|.log`.

---

## 12. 5-minute cross-profession remix guide

| Swap to | Keep | Change |
|---|---|---|
| **Architect / structural engineer** | Everything — the diagrid model, stress legend, commissions gallery and technical sheets are already native to the profession | Replace `PROFILE`, `COMMISSIONS` (specs/findings/results), registrations in `CredentialsSection` data |
| **Management / strategy consultant** | Hero 3D could become a market or org-network heatmap; keep gallery, sheets, booking dialog | Rewrite service models (Diagnostic, Transformation, Board Advisory), replace photos, rename `MODEL VIEW` sublabels |
| **Lawyer / expert witness** | Forensic service card, credentials rows, endorsements, tech sheets | Swap hero model for a case-timeline 3D or keep diagrid as "the evidence model"; change palette accents in `base.css` tokens only |
| **Medical / clinical specialist** | Credentials & licences, service models, consultation booking validation, two-line footer | Replace photo plates, drop gallery to Procedures, reword |
| **Product designer / UX consultant** | Whole interaction vocabulary (preloader, spotlight, split text, pinned gallery, dialogs) | Replace the 3D object in `diagrid.js` (columns/storeys/panel shader are parameterised at the top), rewrite content |

**Where to edit what**
- Colours/tokens → `src/styles/base.css` `:root`.
- All copy & data → `src/data/practice.js`.
- Model geometry/camera → `src/three/diagrid.js` (`N_COLS`, `N_FLOORS`, `fitFor()`, `computeTargets()`).
- Mode labels & legend text → `MODEL_MODES` + `HeroStage.vue`.
- Gallery card sizing/travel → `commissions.css` (`--card-w` clamps) and `CommissionsSection.vue` `measure()`.
- Motion timings → `base.css` (`.split`, `.curtain`), `header.css` (indicator, `menuRise`), `Preloader.vue` (0.36 s draw / 700 ms hold / 1090 ms done).
- Booking rules → `ConsultationDialog.vue` `validate()`.

---

## 13. Local development, build & deployment

```bash
# from templates/marcus-sterling-professional-vue
npm install
npm run dev        # Vite dev server
npm run build      # → dist/  (index.html + assets/index-*.js + assets/style-*.css)
npm run preview    # preview the production build
```

**CodeSandbox static deployment (Define API, create-only):** POST `{"files": {…}}` to
`https://codesandbox.io/api/v1/sandboxes/define?json=1` with `sandbox.config.json` = `{"template":"static"}`,
`index.html` and the two `dist/assets/*` text files (no `package.json`, no `vite.config.js`). The response
`{"sandbox_id": "lmrmyn"}` is this delivery → **https://lmrmyn.csb.app/**.

Notes: the static Define API stores text only; fonts are data-URI in the CSS and photos are inlined as data
URIs / served from the bundle, so no binary upload is needed. CodeSandbox shows a one-time "Yes, proceed to
preview" gate to new visitors and injects a small "Open Sandbox" iframe badge bottom-right; the hero scroll
cue, gallery footer controls and footer back-to-top are offset to stay clear of that badge.

---

## 14. Credits & licences

- **Vue 3.5** (MIT) · **Three.js 0.170** (MIT) · **Vite 5.4** (MIT).
- **Bricolage Grotesque** (Mathieu Triay, SIL OFL 1.1), **Hanken Grotesk** (Alfredo Marco Pradil, SIL OFL 1.1), **Instrument Serif** (Instrument, SIL OFL 1.1), **JetBrains Mono** (JetBrains, SIL OFL 1.1) — self-hosted WOFF2 subsets in `src/assets/fonts.css`.
- **Photography:** 10 Pexels photos listed in §6 (Pexels licence, free to use; attribution not required, credited in the footer colophon and manifest).
- **Everything else** — names, commissions, figures, registrations, endorsements, copy and the Three.js diagrid model — is original work written for this template and is fictional.

---

## 15. Dense typo-tolerant keyword block (for main-site search)

**Category / type aliases:** professional portfolio, professional portfolo, professional portfoli, professional portofolio, proffesional portfolio, proffessional portfolio, consultant portfolio, consultant portfolo, consultant portofolio, consultent portfolio, consultancy portfolio, advisory portfolio, advisory practice website, practitioner portfolio, practitioner portfoli, practioner portfolio, practicioner portfolio, specialist portfolio, expert portfolio, expert witness portfolio, personal professional website, executive portfolio, single page consultant site, one page consultant website, chartered engineer portfolio, engineer portfolio template, architect portfolio template, facade engineer website, structural engineer portfolio, structural engineer website, facade consultant website, independent consultant website, freelancer consultant portfolio, B2B consultant website, professional services website template.

**Profession / content keywords:** Dr. Marcus Sterling, Dr Marcus Sterling, Marcus Sterling, Sterling Facade & Structure, Sterling Facade and Structure, sterlin facade, marcus sterlin, principal facade consultant, principal facade and structural consultant, facade engineering, façade engineering, facad engineering, facade consultancy, facades consultant, structural consultant, structral consultant, structral consultent, chartered structural engineer, CEng, CEng FIStructE, FIStructE, IStructE, P.Eng, PEO Ontario, Engineering Council UK, peer review, peer review audit, facade advisory, facade engineering advisory, forensic engineering, forensic expert witness, expert witness testimony, expert witness report, building envelope consultant, curtain wall consultant, unitised facades, unitized curtain wall, diagrid facade, diagrid structure, diagrid tower, stress heatmap, utilisation ratio, load path, glass cladding, triple silver IGU, technical sheet, commission sheet, case study dialog, project technical sheet, consultation booking, book a consultation, 30 minute consultation, engagement models, advisory service models, credentials and licences, chartered credentials, registrations, speaking and publications, keynotes, client endorsements, testimonials, London, Singapore, Toronto, Ontario, UK.

**Hero / 3D / WebGL keywords:** three js hero, three.js portfolio, threejs 3d hero, three js diagrid model, interactive 3d model hero, webgl hero, webgl portfolio hero, real 3d portfolio, 3d hero section, 3d architectural model, 3d structural model, procedurally built tower, instanced mesh tower, instanced mesh cylinders, custom glass shader, fresnel glass shader, orbit drag 3d, drag to orbit, scroll to rotate, scroll linked 3d, pointer drag orbit, idle auto orbit, wireframe view, wireframe mode, 3d wireframe tower, stress heatmap view, stress visualisation, utilisation heatmap, glass cladding view, clickable view modes, model view buttons, live readout, yaw pitch readout, readpixels test, svg fallback, webgl context loss, prefers reduced motion 3d, static webgl frame.

**Effects vocabulary keywords:** blueprint preloader, blueprint loader, svg line draw preloader, stroke dashoffset preloader, architectural preloader, page preloader, glassmorphic navbar, glass nav bar, sticky glass header, backdrop blur header, sliding active indicator, active section indicator, scroll spy, scrollspy nav, kinetic overlay menu, fullscreen menu overlay, full screen nav menu, kinetic typography menu, word rise animation, focus trap menu, radial spotlight cursor, spotlight cursour, spotlight cursor effect, glow cursor, cursor glow follow, illumination cursor, dark surface spotlight, horizontal scroll gallery, horizontal scroll gallery pinned, scroll driven horizontal scroll, pinned horizontal section, sticky horizontal scroll, scroll linked gallery, drag scrub gallery, wheel horizontal scrub, filter chips, clip path curtain reveal, clip-path reveal, curtain image reveal, image wipe reveal, split text reveal, split text scroll animation, line by line text reveal, word mask reveal, masked text rise, scroll choreography, reveal on scroll, intersection observer reveal, hover delta, micro interactions, dialog technical sheet, html dialog, native dialog modal, booking dialog, consultation form validation.

**Palette / style keywords:** dark navy portfolio, abyssal navy #050A14, electric amber #F59E0B, amber on navy, navy and amber website, platinum #F8FAFC, cool pewter #94A3B8, dark blueprint aesthetic, blueprint grid background, technical drawing style website, engineering drawing style, architectural sheet design, hairline borders, dark mode consultant site, light section contrast, platinum section, no warm cream, no terracotta, premium dark portfolio, fintech-grade dark UI, editorial technical layout.

**Typography keywords:** Bricolage Grotesque, Hanken Grotesk, Instrument Serif italic, JetBrains Mono, self hosted fonts, self-hosted woff2, no google fonts, zero cdn fonts, data uri fonts, font inlining, base64 woff2, variable font display, serif italic accent, mono metadata labels.

**Stack keywords:** vue 3 portfolio, vue3 portfolio template, vue 3.5, vue sfc portfolio, vue single file components, vite 5.4, vite vue three, vite portfolio template, three.js r170, threejs, webgl, glsl shader, instancedmesh, instanced mesh, intersection observer vue, resize observer, requestAnimationFrame, pointer capture, scroll snap, native dialog element, css custom properties, clamp typography, zero dependencies, no ui library, vanilla css, static site, static template, codesandbox static deployment, define api, csb.app, webp images, pexels photos, runtime font guard, zero cls, cumulative layout shift zero, core web vitals, layout shift fix.

**Common misspellings & typo variants:** portfoloi, portfolo, portfoli, portofolio, portfolion, potfolio, protfolio, portfolia, portflio, portfollio, portfoliio, consulant, consultent, consulttant, constultant, consultan, consultat, consultantt, proffesional, proffessional, profesionl, profeshional, portfólio, façad, facad, faccade, facede, structral, structurral, strutural, structual, enginer, engeneer, enigneer, chartered enginier, deagrid, diaggrid, diagrd, diagridd, hypergrid, heatmapp, heat map, heat-map, wirefram, wire frame, wire-frame, clading, cladng, claddng, glasscladding, glasmorphism, glassmorhpism, glassmorphism, glassmorpism, backdrop-blur, blur backdrop, spotlite, spot light cursor, curser, coursor, spotlight curser, scrollspy, scroll spy, scroll-spay, split text, splittext, split-text, clip path, clipath, clip-path, curtain revele, curtain reveal, kinetic menue, overlay menue, fullscreen menu, full screen menu, kinetik, preloader, pre loader, pre-loader, blueprint loader, techincal sheet, tecnical sheet, technical sheet dialog, testomonial, testimoinal, endorsment, endorseement, keynots, publicaton, publictions, consultaton, consultaion, booking dialg, dialog box, modal popup, two line footer, two-line footer, 2 line footer, clean footer.

**Search-intent phrases:** "dark consultant portfolio template", "professional consultant portfolio website", "structural engineer portfolio template", "facade engineer website template", "3d hero professional portfolio", "three.js 3d portfolio hero", "interactive 3d model hero section", "wireframe stress heatmap glass views", "diagrid facade 3d model", "vue 3 portfolio template three.js", "vue vite portfolio template", "consultant portfolio with booking form", "expert witness portfolio website", "technical sheet project gallery", "horizontal scroll gallery website template", "pinned horizontal scroll section", "split text scroll reveal", "clip path curtain image reveal", "glassmorphic navbar sliding indicator", "full screen kinetic menu template", "spotlight cursor website effect", "dark navy amber portfolio", "self-hosted fonts portfolio template", "no google fonts template", "zero cls landing page template", "professional services one page template", "portofolio consultent 3d", "facad structral 3d portfoli".

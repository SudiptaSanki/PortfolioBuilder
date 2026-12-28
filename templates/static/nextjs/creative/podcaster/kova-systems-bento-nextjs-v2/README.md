# Kova Systems v2: Notched-Tab Dark Bento · Design Engineer Portfolio (Next.js 15)

**Kova Systems v2, the portfolio of fictional staff design engineer Mina Kova**
Next.js 15 App Router (static export `out/`) · React 19.1 · Lucide icons · self-hosted WOFF2 data-URI fonts · zero runtime CDN requests

> **v2 supersedes `templates/kova-systems-bento-nextjs/` (v1, kept untouched).** This rebuild keeps everything that already worked: the dark notched-tab bento frame, the deep graphite palette, Host Grotesk + DM Mono, the iridescent Settle card, the spring/halo motion, all four playable micro-demos, the case-study drawers and the printable A4 CV `<dialog>`. On top of that it runs a light anti-AI-slop cleanup (removes slash eyebrow labels, repeated `↗` arrows and wordy micro-copy), rewrites every headline, intro and case study through the humanizer pass, and turns the page into a real connected vertical scroll flow: **Work → Play → Experience → Contact**, with a full CV section inline, a one-tap copy-email button, an inline contact/booking form directly on the page, and a direct printable A4 CV button.

**Live demo:** https://fs5lcf.csb.app/
**Editor:** https://codesandbox.io/s/fs5lcf
**Source:** `templates/kova-systems-bento-nextjs-v2/`
**Screenshots (live):** `downloads/kova-systems-v2-live.png` (desktop hero above the fold) · `downloads/kova-systems-v2-demos.png` (playable demos interacted: queue cleared, Wave loader, token flipped) · `downloads/kova-systems-v2-contact.png` (connected Experience next link, copy email, inline contact form, footer)

---

## 1. Quick facts

| | |
|---|---|
| **Archetype** | Design engineering / job portfolio template. Useful for a staff product designer who codes, a design engineer, a design-systems lead, a front-end product designer or a developer-tools designer |
| **Persona** | **Mina Kova**, fictional Staff Design Engineer at **Halcyon Pay** (Lisbon, remote-first). Projects: Settle (one-swipe payment link), Atlas (shared design system), Rivet (self-clearing review queue) |
| **Hero architecture** | Not a split hero. The same notched-tab sheet rising from a graphite ground: citron-dot identity line, two-line headline, one sentence, one white pill CTA ("Book a call", scrolls to Contact) and one text link ("or read the CV", scrolls to Experience), then a three-cell hairline context strip. The work bento peeks above the fold exactly like v1 |
| **Stack** | Next.js 15.5.31 App Router · React 19.1.1 · `lucide-react` 0.469.0 · plain CSS (6 stylesheets + generated fonts.css) · HTML Canvas 2D for the loader and token sphere · zero animation libraries, zero WebGL |
| **Live URL** | **https://fs5lcf.csb.app/** (CodeSandbox static sandbox `fs5lcf`, https://codesandbox.io/s/fs5lcf) |
| **Reference direction** | v1 reference `https://ysuriadesign.com/` (2026 Awwwards scout): notched top tab with concave fillet, centred dark panel, neo-grotesk display type, white pill CTA, hairline context strip, highlighted-work bento starting with a glowing payment card |
| **Colour story** | 60% Deep Graphite `#090A0D` ground / `#101216` sheet / `#15171D` cards · 30% Porcelain `#F1F2F5` + slate greys `#C3C7D0` `#8E94A0` `#666C78` · 10% Signal Citron `#D6F75A` (active dots, check marks, armed thumb, loader peaks, token pole) with one iridescent mint to sky to violet to pink rim reserved for the Settle payment card |
| **Typography** | **Host Grotesk** variable 300 to 800 + italic (display, headings, body, buttons) · **DM Mono** 400/500 (context strip labels, PR numbers and branches, card number, references, CV dates, captions). Self-hosted WOFF2 data URIs (94.5 kB CSS), zero Google Fonts / CDN requests |
| **Icons** | Lucide (`lucide-react`) at 1.5 to 2.4 px strokes, always `currentColor`: ArrowDown (3 Next connectors), Check, ChevronsRight, Nfc, RotateCcw, GitMerge, Rotate3d (token hints), FileText, Printer, X, ChevronDown (form select), Copy (copy email). No `↗` / `→` arrows anywhere |
| **Size** | One static route (18 kB page, 121 kB first load JS). CSS 143.7 kB raw (94.5 kB inlined fonts) / 49.2 kB app CSS. Export folder 1.1 MB / 20 files; CodeSandbox payload 18 files / 1,029,354 chars / 1,005.2 kB |
| **Content** | Every name, company, case study, metric, CV entry, contact detail and reference is original fictional demo copy written for this template |
| **Verification** | **477 / 477 checks pass** on the local `out/` build and **477 / 477** on the live `csb.app` URL: desktop 1440×900 (127), mobile 390×844 (115), landscape 844×390 (115), reduced motion 1440×900 (120). Max session CLS 0.00425 (desktop 0.00007 to 0.00009), 0 px overflow, 0 console/page/network errors |

---

## 2. What v2 changes, and what it keeps

### 2.1 Kept exactly as v1, as Muse asked ("animations and others are okay")

| Preserved | Detail |
|---|---|
| Dark notched-tab frame | `#090A0D` ground, `#101216` sheet, `#15171D` cards, 28 px sheet radius, 46 px raised tab (56 px mobile), 20 px concave radial-gradient fillet on `::before`, frosted stuck state |
| Palette, type, spacing rhythm | Same base tokens, Host Grotesk + DM Mono data-URI fonts, same bento 12-column grid, same card chrome and elevation shadows |
| Swipe-to-send payment card | Iridescent rim, blurred halo, NFC card, 58 px slider with 46 px thumb, 80% arm threshold, spring receipt, pointer tilt, keyboard control, reset. Mechanics untouched |
| Self-merging PR feed | Three rows (`#412` `#418` `#421`), sequential build/visual/a11y checks, FLIP row removal, reserved merged-log slot, "Queue clear." empty state, restore/reset |
| 121-dot loader lab | 11×11 canvas, Orbit / Wave / Pulse / Cascade math, segmented switcher, IntersectionObserver pause, static frame under reduced motion |
| 84-point token sphere | Fibonacci sphere + geodesic edges, drag with inertia, click/Enter/Space 3D flip to metrics |
| Case-study drawers | Native `<dialog>` right drawer / bottom sheet, focus trap, backdrop close, Escape, scroll lock with scrollbar compensation, `overscroll-behavior: contain` |
| Printable A4 CV `<dialog>` | Six sections, `window.print()`, `@media print` white A4 document, break-safe sections |
| Scroll reveals | `data-reveal` + `data-in` attribute with `translate` (never `class`, never layout properties) |
| Zero external requests | Fonts are data URIs, favicon is an inline SVG data URI, artwork is CSS/Canvas/DOM |

### 2.2 Cleaned and added in v2

| Change | Where |
|---|---|
| Removed every slash eyebrow label ("Case study / Payments", "Halcyon Pay / Settle", "Rivet / review queue", "Atlas / Design tokens", "Kova Lab / Motion", "Curriculum vitae") | All cards, case sheets, CV drawer. Cards now lead with a plain title plus one quiet helper line (`.card-sub`) |
| Removed `↗` arrows from buttons and cards | Payment card corner becomes a text button "Read the case"; case cards end with "Read the case"; hero CTA and case CTA are plain labels; only the 3 "Next: …" links carry a down arrow (ArrowDown) because it shows scroll direction |
| Removed HUD-ish micro-readouts | The swipe percentage readout is gone (the slider still exposes `aria-valuenow`); "121 dots" header meta removed; token back-face eyebrow "Atlas, v4.2" becomes a plain "Atlas" |
| Rewrote all copy through `humanizer` | Headline, hero sub, section ledes, card helpers, three case studies, CV profile and bullets, loader captions, contact copy. Shorter sentences, straight quotes, zero em/en dashes, zero middle-dot chains, zero ALL-CAPS labels, zero "not X but Y" or one-line closers |
| Four-tab notched nav | **Work / Play / Experience / Contact** with scroll spy across all four sections. On phones ≤560 px the wordmark text hides (mark stays, 44 px target) so the four tabs fit comfortably at 320 px |
| Connected vertical flow | Sections sit in one sheet in order; 3 quiet "Next: …" connectors join them; hero "Book a call" scrolls to Contact, "or read the CV" scrolls to Experience; CV strip "Read the experience" scrolls to Experience |
| Inline Experience section | Full scannable CV on the page: profile lede, 3 roles with dates and bullets, 4 capability rows, 3 education rows, and a "Print or save A4 CV" button that opens the printable dialog |
| Inline Contact section | Direct contact facts, a one-tap **Copy** email button, a printable A4 CV button, and a validated contact/booking form right on the page (Name, Email, Topic select, Message) with inline receipt and ready-to-send mailto draft |
| CV strip rewired | The existing "Nine years, three roles" bento card stays; its main button now scrolls to the inline Experience and "Print CV" still opens the printable dialog |
| Quiet section hierarchy | Section headings grow from 15 px labels to 1.35 to 1.8 rem headings with a short lede below, plus right-aligned one-line meta (same typeface and colours) |

---

## 3. The connected scroll flow

```
notched tab bar (sticky, scroll spy: Work / Play / Experience / Contact)
├── Hero (#top)                    identity, headline, sub, Book a call → #contact, or read the CV → #experience, 3-cell context strip
├── Work (#work)                   Selected work header + lede
│   ├── PaymentDemo (span 7×2)     live swipe demo + "Read the case"
│   ├── CaseCard halcyon (span 5)  Settle, for Halcyon Pay
│   ├── CaseCard atlas (span 5)    Atlas, the shared design system
│   ├── CaseCard rivet (span 7)    Rivet, a pull-request queue (wide)
│   ├── CvStrip (span 5)           Nine years, three roles → Read the experience / Print CV
│   └── Next: Playground ↓
├── Play (#play)                   Playground header + lede
│   ├── PrFeedDemo (span 5)
│   ├── DotMatrixDemo (span 4)
│   ├── TokenSphereDemo (span 3)
│   └── Next: Experience ↓
├── Experience (#experience)       inline CV: profile, 3 roles, capabilities, education, Print or save A4 CV
│   └── Next: Contact ↓
├── Contact (#contact)             email + Copy, based, reply time, A4 CV button, inline form/receipt
└── Footer                         brand, Work / Play / Experience / Contact, guarded email, ©, Back to top
```

Scroll spy picks the active tab when a section's top passes `max(150px, 45% of viewport height)`, and the tab bar flips to its compact stuck state past `scrollY > 34`. Tabs, connectors and the two hero actions all use the same reduced-motion-aware smooth scroll. Section anchors carry `scroll-margin-top: 62px`.

---

## 4. The four playable micro-demos (unchanged mechanics)

### 4.1 Swipe-to-send payment card (`PaymentDemo.jsx`, `#payment-demo`)

- Card: 328 px max, `aspect-ratio 1.586`, outer radius 22 / inner face 20.5, iridescent rim, Settle brand, NFC icon, `•••• •••• •••• 4912`, Mina Kova, `09/29`, over the blurred halo.
- Slider: `role="slider"`, `tabIndex=0`, `aria-valuemin/max/now/valuetext`, 58 px tall, 46 px thumb, drag, click-on-track pull, `touch-action: none`.
- Arm at `p ≥ 0.8`: citron glow, track border, thumb, "Release to send" hint and `aria-valuetext`. Release below threshold springs back to 0.
- Send: `pay-pop` spring (0.975 → 1.03 → 1, 0.62 s `--ease-spring`), receipt cross-fade ($240.00, "Paid to Anya Sokolova", stamped date), done line now reads "Sent to Anya Sokolova" with `ref SET-XXXX`, live region announces the payment. "Send another" resets.
- Keyboard: arrows ±10%, Home 0, End 100%, Enter/Space sends when armed. Fine-pointer tilt only. Pointer case link "Read the case" opens the Halcyon sheet.
- v2 copy edits only: eyebrow removed, helper line "Settle, Halcyon Pay. Drag past 80% to send.", percentage readout removed, done line reworded.

### 4.2 Self-merging PR feed (`PrFeedDemo.jsx`, `#pr-demo`)

- Three open rows with `build`, `visual`, `a11y` checks queued as dim dots; header shows `3 open` and a reset icon (disabled while pristine).
- Approve & merge: row turns `running`, checks pass every 340 ms, citron check chips light up, count drops live, merged log chip appends, row leaves via FLIP transform (list height reserved by measured `min-height`), empty state "Queue clear. All three merged. The main branch is quiet." with "Restore queue".
- Reduced motion collapses timings to 45 ms steps / 120 ms holds and keeps every state observable.
- v2 copy edits only: eyebrow removed, helper line "Rivet. Approve one and the checks run in order."

### 4.3 Dot-matrix loader lab (`DotMatrixDemo.jsx`, `#loader-demo`)

- 176 × 176 CSS px canvas, 11 × 11 = 121 dots, DPR clamp 2, `role="img"` with dynamic label.
- Patterns: Orbit (three satellites), Wave (crossed sine ridges), Pulse (radial ripple plus core), Cascade (diagonal sweep that wraps).
- Segmented switcher (44 px buttons, container 14 / button 11), caption live region; rAF pauses offscreen; reduced motion draws one static frame at `t = 1.12` and still redraws on pattern change.
- v2 copy edits only: eyebrow and "121 dots" meta removed, helper line "Four patterns on an 11 by 11 grid.", title "Dot-matrix loader".

### 4.4 Spin-to-reveal token sphere (`TokenSphereDemo.jsx`, `#token-demo`)

- Geodesic wireframe sphere: 84 Fibonacci points, edges where dot product > 0.90, perspective projection `2.6 / (2.6 − z)`, depth-graded alpha, one citron pole node.
- Idle drift, pointer drag with inertia (yaw 0.0092 rad/px, pitch clamped ±1.2), 5 px drag suppresses click; click / Enter / Space flips `rotateY(180deg)` over 0.62 s.
- Back face: "Atlas / Design system numbers": tokens 1,284, components 214, motion curves 32, contrast floor AA+, teams 6. Polite live announcement; `aria-pressed` and `data-flipped` track state.
- v2 copy edits only: eyebrow and decorative header icon removed, helper line "Drag the sphere, then click for the Atlas numbers.", back-face label simplified.

---

## 5. Experience / CV, inline and printable

### 5.1 Inline section (`ExperienceSection.jsx`, `#experience`)

- Section head: "Experience" + "Nine years, three roles" + profile lede from `CV.profile`.
- Roles (`ol.exp-timeline`, 3 items):
  - **Halcyon Pay**, Staff Design Engineer, 2023 to now, Lisbon, remote-first. 2 bullets.
  - **Northline Studio**, Senior Product Designer, 2020 to 2023, Remote. 2 bullets.
  - **Independent practice**, Product Designer and Front-End, 2017 to 2020, Lisbon. 2 bullets.
- Side column: **Capabilities** (4 rows: Design systems, Interface and motion, Engineering, How I work), **Education and notes** (BFA Aalto University 2013 to 2017; Ledger Conference 2025 talk; English, Portuguese, Russian), and the **Print or save A4 CV** button (opens the CV `<dialog>`).
- Dates use tabular numerals; role headers keep the same `.cv-*` styles as the v1 drawer so the two surfaces match.

### 5.2 Printable CV dialog (`CVSheet.jsx`, `#cv-sheet`)

- Opens from Experience "Print or save A4 CV", CV strip "Print CV", or Contact "Print or save A4 CV". Native `<dialog>`, right drawer 640 px on desktop, bottom sheet on phones, focus trap, Escape, backdrop close, scrollbar compensation.
- Six sections: Profile, Experience, Selected work, Capabilities, Education & notes, Contact (guarded `mailto:`).
- "Print or save PDF" buttons call `window.print()`. `@media print` turns only the open CV dialog into a clean white A4 document (14 mm margins, `#101010` ink, chrome hidden, break-safe sections, single column).
- v2 copy edits: eyebrow removed, role dates use "to" ranges, straight quotes, reworded profile and bullets.

---

## 6. Inline Contact form and one-tap copy email

### 6.1 Contact facts + copy email (`ContactSection.jsx`, `CopyEmailButton.jsx`, `#contact`)

- Section head: "Contact" + "Open to roles and projects" + intro ("I'm taking on one new role or project for spring 2026. Tell me what you're building and I'll reply within two working days.").
- Facts: **Email** with the guarded `mailto:mina@kova.systems` link and a **Copy** button (`#copy-email`, 98 × 44 px). Clicking writes the address to the clipboard (`navigator.clipboard.writeText`, textarea + `execCommand` fallback), swaps the label to "Copied" with a check icon for 2.2 s, and announces "Email address copied." in a polite live region. Button width stays fixed so the label swap causes no layout shift.
- **Based**: Lisbon, working remote-first. **Reply time**: Usually within two working days.
- Note: "Applying for a role? The full CV is in the Experience section above." plus a ghost **Print or save A4 CV** button.

### 6.2 Inline contact / booking form (`data-testid="contact-form"`)

- Lives in a bento card on the page, not in a dialog. Fields: Name (text, `autocomplete="name"`), Email (email, `inputmode="email"`), "What do you have in mind?" (select: A full-time role / Contract or freelance work / A design system project / Something else), Message (textarea, max 600). All inputs are ≥48 px tall; borders use a 3:1 `#6a7284` ring on `#0d0f13`.
- Validation on submit: empty submit marks all three required fields `aria-invalid="true"`, renders three inline errors, an alert ("3 fields need a look before the message is ready." / singular form), and focuses the first invalid field. Bad email ("That email address does not look right.") and short message ("A sentence or two helps. Ten characters minimum.") are caught the same way. Errors clear as the visitor fixes each field.
- Valid submit replaces the form with an inline **receipt** (`role="status"`, `aria-live="polite"`, focus moved to it): check mark, "Thanks, {first name}.", "Your note is ready and referenced as KV-26-####. Nothing has been sent yet: open the draft in your mail app to finish.", buttons **Open mail draft** (a `mailto:` with subject, name, email, topic, reference and message prefilled) and **Write another** (resets all fields, clears errors, returns focus to Name).
- Honest demo note under both states: "Demo form. Nothing is stored or sent from this page; the next step opens a ready-to-send draft in your own mail app."
- Reference format: `KV-{yy}-{4 digits}` (for example `KV-26-4821`).

---

## 7. Case-study sheets and copy pass

Three case cards in the Work bento each open a native `<dialog>` sheet (right drawer on desktop, bottom sheet ≤720 px): title, 3 meta cells, Context, What changed (3 bullets), Result (4 numbers + outcome), primary CTA ("Try the swipe demo" / "Spin the Atlas token" / "Merge a pull request") and Close. "Try …" closes the sheet, waits for scroll unlock, then scrolls and focuses the live demo.

Copy rewrite summary (humanizer pass, facts and numbers preserved):

| Case | Title | Card title | Card summary |
|---|---|---|---|
| Halcyon Pay | Sending money in one swipe | Settle, for Halcyon Pay | I rebuilt Halcyon's payment link around one deliberate swipe, then wrote the motion behind it. |
| Atlas | One radius scale, six product teams | Atlas, the shared design system | Five overlapping component libraries became one token set and a release train six teams actually use. |
| Rivet | A review queue that clears itself | Rivet, a pull-request queue | A review feed where passing checks hand the merge decision straight back to the author. |

Structured results keep their exact figures (`+14%`, `9.2s to 3.8s`, `Down 31%`, `3 to 1`; `214`, `1,284`, `6 of 6`, `40% less`; `6h to 38m`, `9.4`, `under 4 min`, `12`). The minus-sign glyph and em dashes in v1 data were replaced with plain words ("Down 31%", "40% less", "2025 to 2026") so the visible copy contains zero em/en dashes.

---

## 8. Anti-AI-slop audit

Checked in code and asserted on every viewport by the verification suite:

| AI-slop tell | v1 | v2 |
|---|---|---|
| Slash eyebrow labels above every heading | "Case study / Payments", "Halcyon Pay / Settle", "Rivet / review queue", "Atlas / Design tokens", "Kova Lab / Motion", "Curriculum vitae" | Removed. Zero `.card-label` elements, zero `" / "` visible text, zero eyebrow classes. Cards lead with title + one quiet helper line |
| Mechanical `↗` on every button/card | Corner arrow buttons, case-card arrow circles, hero arrow, CV strip arrow, case CTA ArrowRight | Removed. Zero `ArrowUpRight` / `ArrowRight` icons or `↗`/`→` glyphs. Only 3 ArrowDown icons on the "Next: …" scroll connectors |
| Middle-dot chains (`A · B · C`) | None added | Zero `·` in visible text (asserted) |
| Em / en dashes everywhere | Dates and lists used `—` | Zero `—` / `–` in visible text (asserted); ranges read "2025 to 2026" |
| ALL-CAPS micro-labels | None | Zero `text-transform: uppercase` rules and zero uppercase computed styles |
| Section numbering (`01 / 02 / 03`) | None | None |
| Periods in hero headline | "I design the interface. / Then I build the system behind it." | "I design the interface, / then build the system behind it" (no full stop) |
| Wordy / inflated copy | "Three interface studies, live and touchable", "Featured demo and three case studies", "Sent in one gesture" | "Three interface studies", "Three projects, one you can try", "Sent to Anya Sokolova", shorter case contexts, profile and bullets |
| HUD telemetry / decorative chrome | Swipe `%` readout, "121 dots", "Atlas, v4.2", decorative header icons on token/loader cards | Removed where it added nothing; decorative card-head icons removed from token card; loader meta removed |
| Generic borders / radical redesign | n/a | No visual redesign: frame, palette, gradients, halo, cards, art and animations are preserved per Muse's note |

Humanizer pass rewrote every paragraph through the 26-pattern list (no "not X but Y", no one-line closers, no forced triads, no stacked qualifiers, active voice, straight quotes, no chatbot residue). Numbers, dates, names and claims match v1 except the worded minus signs.

---

## 9. Craft rules and playbook compliance

| Rule | Implementation in v2 | Verified |
|---|---|---|
| `aspect-ratio` on every media container (Zero-CLS) | `.paycard` 1.586, `.pay__halo` 1.7, `.case-card__art` 3.1 (2.6 mobile), `.art-mini-card` 1.586, `.lab__canvas` 1/1, `.token__canvas` 1/1, radius tiles square | computed `aspectRatio !== 'auto'` on six probes |
| `text-wrap: balance` headings, `pretty` body | h1/h2/h3, section titles, card titles, receipt title; all paragraphs and summaries | computed styles |
| `tabular-nums` | `body`, `.mono`, dates, counters, slider, references, input select? (form refs use `.mono`) | computed on body, `.now dt`, `.pr__count`, `.cv-job__when` |
| ≥44 × 44 px touch targets | tabs, wordmark (min-width 44 even when text hides on phones), buttons, link-quiet, card-link, next links, copy button, email link, inputs/select/textarea (≥48), slider (58), segment buttons (44), token button, footer links, dialog controls | automated sweep of every visible interactive element outside dialogs (including form fields) plus inside both dialogs: 0 violations |
| Concentric radii | paycard 22 / face 20.5 (+1.5 rim); segment 14 / button 11 (+3 padding); radius demo tiles 12/6, 17/11, 8/2 (+6 padding) | computed assertions |
| Optical padding (2 px less on icon side) | `.btn--icon-left` 18 vs 20 (Experience print), `.btn--sm.btn--icon-left` 12 vs 14 (Contact print, CV print) | computed assertions |
| Forms: 3:1 border contrast | inputs, select, textarea use `#6a7284` border on `#0d0f13` inside `#15171d` cards (≈ 3.7:1) | visual + computed colour |
| Hover only under `@media (hover: hover)` | every `:hover` rule wrapped; `-webkit-tap-highlight-color: transparent` on html, buttons, interactive controls | stylesheet walk: 0 hover rules outside hover media |
| `overscroll-behavior: contain` on scrollable dialogs | `.drawer__body` | computed on case and CV drawers |
| Lucide `currentColor` matched to weight | `lucide-react` only; stroke 1.75 on 500-weight controls, 2.0 to 2.4 on solid/tick glyphs; zero hex/rgb strokes | DOM sweep of `svg.lucide` |
| Origin-aware motion, exit faster than enter | drawers slide in 0.34 s from their edge and close instantly; form → receipt fades/rises in 0.3 s, form unmounts immediately; receipt "Write another" resets instantly; no `ease-in`, no `scale(0)` | stylesheet walk: 0 ease-in, 0 `scale(0)` |
| Frequency-calibrated motion | hovers 0.16 to 0.22 s; theatrical moments stay where v1 had them (pay-pop, FLIP, 3D flip) | — |
| `oklch` photo outline rule | n/a: zero raster photos (`<img>` count 0, asserted) | asserted |
| One icon library per surface | Lucide only, 14 distinct icons, all `currentColor` | DOM sweep |

---

## 10. Accessibility and keyboard map

- Landmarks: `<main id="main">`, tab bar `<header>` + `<nav aria-label="Portfolio sections">`, four `<section aria-labelledby>` blocks, footer `<nav aria-label="Footer">`; skip link to `#main`.
- Tabs: real anchors with `aria-current="true"` on the active section, ≥44 × 44, instant 2 px citron `:focus-visible` ring.
- Payment slider: `role="slider"`, `aria-valuemin/max/now/valuetext`, arrow/Home/End/Enter/Space, polite live status.
- PR feed: merge buttons named with PR number and title, check chips with `sr-only` state text, polite live status, reset disabled while pristine.
- Loader: canvas `role="img"` + live `aria-label`; switcher `aria-pressed`; caption `aria-live="polite"`.
- Token: button `aria-pressed`, dynamic `aria-label`, Enter/Space flip, drag suppression so spinning never flips.
- Contact form: visible `<label for>` on all four fields, `autocomplete`, `aria-invalid`, `aria-describedby` error links, `role="alert"` summary, focus moved to the first invalid field on error and to the receipt on success, `role="status"` + `aria-live="polite"` on the receipt.
- Copy email: button with `aria-label="Copy email address"`, label text swaps Copy → Copied, polite `role="status"` announces the result, width fixed to prevent shift.
- Dialogs: native `<dialog>` + `showModal()`, focus trap, Escape/backdrop/close all route through `onClose`, scroll lock with scrollbar compensation, `aria-labelledby`, content unmounted when closed.
- Reduced motion: hero rise, reveals, pay-pop, FLIP glide, spinners, dialog slide, receipt rise, token drift, loader rAF and smooth scroll all disabled or instant; demos stay fully operable.

---

## 11. Motion and reduced-motion matrix

| Moment | Normal | `prefers-reduced-motion: reduce` |
|---|---|---|
| Hero entrance | 0.7 s stagger rise | none |
| Card/section reveals | 0.6 s opacity + `translate` on first intersection | applied immediately |
| Payment send | `pay-pop` 0.62 s spring + receipt cross-fade | instant |
| Swipe thumb spring-back | 0.32 s `--ease-spring` | instant |
| PR check step / hold | 340 ms × 3, 480 + 480 ms | 45 ms × 3, 120 + 120 ms |
| PR row removal | FLIP `translateY` 340 ms | instant |
| Loader | continuous rAF | single static frame; still switches |
| Token idle / drag / flip | drift + inertia + 0.62 s rotateY | no drift/inertia; drag redraws; flip instant |
| Dialog open | panel slide 0.34 s ease-out | instant |
| Next link arrow | 0.22 s `translateY(2px)` on hover | hover transform still allowed but global transition duration collapses to 0.001 ms |
| Receipt | `receipt-in` 0.3 s opacity + `translate` | instant |
| Smooth scroll on tabs/links | `behavior: smooth` | `behavior: auto` |

---

## 12. Zero-CLS and layout notes

1. **New sections reuse the existing type and spacing system.** The Experience and Contact sections add no webfonts, no images and no late-mounted chrome; the form panel reserves its own height and the receipt replaces the form in place after a user action (so the swap is interaction-driven, not a load shift).
2. **Mobile CLS measured at 0.00418 on load (0.00425 across the full interaction session)**; desktop 0.00006 / 0.00007 local and 0.00006 / 0.00009 live; landscape 0.0004 / 0.00048 local and 0 / 0.00008 live; reduced 0 or 0.00076. All well under the 0.02 gate. (v1 reported ~0.000 on mobile; the small extra shift comes from the four-tab bar and new section text settling, not from layout animation.)
3. **Scroll reveal marker lives in `data-in`, not a class**, and animates the `translate` property so hover lifts, card tilt and FLIP transforms never conflict.
4. **FLIP for the PR queue** plus a permanently reserved merged-log slot keeps the Playground height stable.
5. **Classic scrollbar compensation** (`--sbw` padding) keeps the sheet from shifting sideways when a dialog locks scroll. Verified: `.sheet` left edge moves < 0.6 px on dialog open.
6. **Copy button width is fixed at 98 px** so the Copy → Copied label change never nudges the Contact facts column.

---

## 13. Deployment to CodeSandbox (`csb.app`)

1. `cd templates/kova-systems-bento-nextjs-v2 && npm run build` → static export in `out/` (`index.html`, `404.html`, `_next/static/**`, `index.txt`).
2. `kova-v2-verify/deploy.py` collects `index.html` + every `.js`/`.css` under `_next/static`, plus `sandbox.config.json` `{"template":"static"}` (no `package.json`, so CodeSandbox serves it as a static site) and POSTs `{ "files": { ... } }` to `https://codesandbox.io/api/v1/sandboxes/define?json=1`.
3. Payload: **18 files / 1,029,354 chars / 1,005.2 kB** → sandbox id **`fs5lcf`** → live **https://fs5lcf.csb.app/**, editor **https://codesandbox.io/s/fs5lcf**. The full source stays in `templates/kova-systems-bento-nextjs-v2/`.
4. **Cloudflare email guard**: every served `mailto:` anchor (footer email, contact email, CV contact) renders through `MailLink.jsx` with `<!--email_off--> ... <!--email_on-->` comments so Cloudflare Email Address Obfuscation cannot rewrite it and break hydration. The receipt draft link is generated client-side after interaction, so it never passes through Cloudflare HTML rewriting.
5. **Host artifacts (expected, not app errors)**: first direct visits show CodeSandbox's "Yes, proceed to preview" anti-phishing gate; live pages emit 2 to 3 host-origin console messages against `codesandbox.io/api/v1/sandboxes/fs5lcf/phishing`; the small "Open Sandbox" host widget sits bottom-right on the live preview (visible in the delivery screenshots). The verify suite handles the gate and filters host chrome.
6. Self-contained: data-URI fonts and favicon, CSS/Canvas/DOM artwork, zero external requests.

---

## 14. Verification (477 / 477 local and live)

Harness: `/workspace/kova-v2-verify/verify.mjs` (Playwright, headless Chromium, `./run.sh verify.mjs`). Reports: `verify-local.json`, `verify-live.json`; logs `verify-local.log`, `verify-live.log`; deploy record `deploy.json`.

| Profile | Local checks | Live checks | Load CLS (local / live) | Session CLS (local / live) |
|---|---|---|---|---|
| Desktop 1440 × 900 | 127 / 127 | 127 / 127 | 0.00006 / 0.00006 | 0.00007 / 0.00009 |
| Mobile 390 × 844 (touch) | 115 / 115 | 115 / 115 | 0.00418 / 0.00418 | 0.00425 / 0.00425 |
| Landscape 844 × 390 | 115 / 115 | 115 / 115 | 0.0004 / 0 | 0.00048 / 0.00008 |
| Reduced motion 1440 × 900 | 120 / 120 | 120 / 120 | 0 / 0.00076 | 0 / 0.00076 |
| **Total** | **477 / 477** | **477 / 477** | ≤ 0.00418 | ≤ 0.00425 |

What the suite exercises (all four profiles unless noted):

- **Document & tokens**: title (`Kova Systems v2: Mina Kova, Staff Design Engineer`), meta description, theme-color `#090a0d`, lang, single h1, inline SVG favicon, zero `<img>`, graphite/sheet/card colours, Host Grotesk + DM Mono loaded from data URIs, zero external hosts.
- **Notch & four tabs**: raised tab flush right, radial-gradient fillet, wordmark + Work / Play / Experience / Contact ≥44 px, scroll spy at top = Work, each of the four tabs scrolls to its section and marks `aria-current`, stuck state, wordmark returns to top, mobile wordmark stays a 44 px target.
- **Section connectors**: each of the three "Next: …" links scrolls to the next section and syncs the matching tab.
- **Hero & flow**: 0 px overflow, headline lines ≤2 desktop / ≤4 mobile, two hero controls, `text-wrap` balance/pretty, bento peeks above the fold on desktop, 3-cell context strip; document order Work < Play < Experience < Contact; no fixed overlay inside the sheet; "or read the CV" scrolls to Experience with the dialog still closed. ("Book a call" scrolling to Contact was also checked separately on the live URL: contact top 81 px, Contact tab current, inline form visible, no dialog.)
- **Payment demo**: accessible slider, short drag springs back, opacity stays 1, drag past 80% arms ("Release to send"), release → receipt (`$240.00`, "Paid to Anya Sokolova", stamped date, `ref SET-XXXX`, "Sent to Anya Sokolova", polite live text, `pay-pop` or reduced instant), reset, keyboard (8 × ArrowRight + Enter; End + Enter) on desktop/reduced, "Read the case" opens the Halcyon sheet, Escape closes.
- **PR feed**: 3 open rows, 3 merge buttons ≥44, disabled reset, checks start queued, running flag, sequential checks (build → visual → a11y), merged snapshot (flag, 2 open, log #412, reset enabled), FLIP row removal, all three merged → "Queue clear." + 3 log chips + 0 open, Restore queue, header reset cancels in-flight merge.
- **Loader lab**: square canvas, label, four 44 px pressed buttons, four distinct canvas hashes, pressed/data/aria/caption updates, continuous animation normal vs static frame reduced.
- **Token sphere**: button `aria-pressed`, square canvas, idle drift vs still, drag changes canvas without flipping, flip → `matrix3d(-1…)` rotateY + "Design system numbers" + 1,284 / 214 / 32 / AA+ / 6 + "numbers revealed" live text + opacity 1, second click flips back, Enter/Space keyboard flip.
- **Case sheets**: each card opens a sheet with title, 3 meta cells, 3 blocks, 4 results, CTA; dock shape; `overscroll-behavior: contain`; all dialog targets ≥44 px; close button, backdrop click and CTA "try" all work.
- **Experience inline**: profile lede, 3 roles with dates and 2 bullets each, 4 capabilities, 3 education rows, tabular dates, ≥44 px "Print or save A4 CV" button, next link.
- **CV drawer**: Experience button opens the drawer with all six sections; 3 roles, 4 capabilities, tabular dates, guarded mailto; docks correctly; no horizontal shift behind backdrop; `overscroll-behavior: contain`; ≥44 px targets; Print button calls `window.print()`; Escape closes; CV strip "Read the experience" scrolls to the inline section; CV strip "Print CV" opens the drawer; Contact "Print or save A4 CV" opens the drawer; print media produces a white absolute A4 document with hidden chrome and `rgb(16, 16, 16)` ink.
- **Contact inline form**: form on the page (not in a dialog) with 4 labelled fields ≥44 px, 4 topics, ≥44 px submit, ≥44 px copy button, direct mailto, ≥44 px print button; empty submit → alert + 3 invalid fields + focus on Name; invalid email/short message → 2 inline errors + focus on Email; valid submit → inline receipt with `KV-26-####`, focus moved, `role="status"`, mailto draft containing name, email, topic, reference and message, two ≥44 px actions; "Write another" resets and focuses Name; one-tap copy email shows "Copied", announces politely and writes `mina@kova.systems` to the clipboard (where the headless browser exposes it).
- **Anti-AI-slop audit**: zero up-right/right arrow icons or glyphs, zero arrow buttons, 3 down-arrow Next links; zero slash eyebrow labels, zero middle-dot chains, zero em/en dashes in visible text, zero eyebrow classes; zero `text-transform: uppercase` rules or computed styles; hero headline has no full stop; ≥5 quiet helper lines; 3 Next connectors.
- **Craft audits**: all `:hover` rules inside `@media (hover: hover)`, zero ease-in / `scale(0)`, concentric radii (22/20.5, 14/11, 12/6), optical padding (18/20, 12/14), transparent tap highlight, tabular-nums, aspect-ratio probes, Lucide `currentColor` strokes, 44 px sweep including form fields, 7 Hover-Delta probes (tab, solid button, case card, text button, next link, segmented button, footer link), load and session CLS, 0 px overflow, 0 console/page errors, 0 failed requests.

---

## 15. Build and customize

```bash
cd templates/kova-systems-bento-nextjs-v2
npm install
npm run dev        # http://localhost:3000
npm run build      # static export → out/
```

- **Copy & data**: everything editable lives in `app/lib/data.js`: `EMAIL`, `NOW_ROWS`, `CASES` (3 case studies), `PR_ROWS`, `LOADER_PATTERNS`, `TOKEN_ROWS`, `CV`, `CONTACT` (intro, location, reply time, topics, demo note). Change the persona there first.
- **Hero & metadata**: `Hero.jsx`, `layout.js`, `TabBar.jsx` (the four tab labels), `SiteFooter.jsx`.
- **Colours**: tokens at the top of `app/styles/base.css`. The payment rim gradient also appears in `demos.css` and `bento.css` (`.paycard`, `.art-mini-card`, `.art-swatch.is-rim`).
- **Fonts**: the WOFF2 data URIs in `app/fonts.css` are copied unchanged from v1. `kova-work/build_fonts.py` regenerates that file if the font set changes.
- **Deploy**: after `npm run build`, run `python3 kova-v2-verify/deploy.py` (edit `OUT` if the folder moved). The CodeSandbox Define API is create-only, so every deploy gets a new sandbox ID.

---

## 16. Source file map

```
templates/kova-systems-bento-nextjs-v2/
├── README.md                     this file (supersedes the v1 README)
├── package.json                  kova-systems-bento-nextjs-v2 2.0.0 · next 15.5.31 · react 19.1.1 · lucide-react 0.469.0
├── next.config.mjs               output: 'export', trailingSlash: true, images.unoptimized
├── sandbox.config.json           {"template": "static"}
├── app/
│   ├── layout.js                 metadata, viewport, favicon data URI, skip link, js flag, imports fonts + 6 stylesheets
│   ├── page.js                   renders <Site />
│   ├── fonts.css                 self-hosted WOFF2 data URIs (unchanged from v1)
│   ├── lib/data.js               EMAIL, NOW_ROWS, CASES, PR_ROWS, LOADER_PATTERNS, TOKEN_ROWS, CV, CONTACT
│   ├── components/
│   │   ├── Site.jsx              state: tab, stuck, cvOpen, caseId; 4-section scroll spy; reveal; goTo; sections in order
│   │   ├── TabBar.jsx            notched tab bar: wordmark + Work / Play / Experience / Contact
│   │   ├── Hero.jsx              H1, sub, Book a call → Contact, or read the CV → Experience, context strip
│   │   ├── PaymentDemo.jsx       swipe-to-send payment card (mechanics unchanged; copy cleaned)
│   │   ├── PrFeedDemo.jsx        self-merging PR feed (mechanics unchanged; copy cleaned)
│   │   ├── DotMatrixDemo.jsx     11×11 loader lab (mechanics unchanged; copy cleaned)
│   │   ├── TokenSphereDemo.jsx   geodesic sphere + drag inertia + 3D flip (mechanics unchanged; copy cleaned)
│   │   ├── CaseCard.jsx          whole-card button: art, title, summary, meta, "Read the case"
│   │   ├── CaseArt.jsx           CSS mini illustrations (receipt, swatches/radii, PR rows), unchanged
│   │   ├── CaseSheet.jsx         native dialog case study (right drawer / bottom sheet)
│   │   ├── CvStrip.jsx           CV bento card: Read the experience / Print CV
│   │   ├── ExperienceSection.jsx NEW inline CV section: roles, capabilities, education, print button, next link
│   │   ├── ContactSection.jsx    NEW inline contact facts + validated contact/booking form + receipt
│   │   ├── CopyEmailButton.jsx   NEW one-tap clipboard copy with Copied state and live announcement
│   │   ├── CVSheet.jsx           native dialog printable A4 CV
│   │   ├── SiteFooter.jsx        footer nav (4 sections), guarded email, copyright, back to top
│   │   ├── MailLink.jsx          Cloudflare-guarded mailto renderer
│   │   ├── NotchMark.jsx         notched-square logomark SVG
│   │   ├── useModalDialog.js     showModal wiring, focus trap, backdrop, Escape, scrollbar compensation
│   │   └── useReducedMotion.js   matchMedia hook
│   └── styles/
│       ├── base.css              tokens, reset, type, buttons, icon-btn, link-quiet, reveal, reduced motion (unchanged)
│       ├── frame.css             page, frame, tab bar/notch, sheet, hero, section heads + Next links, footer, responsive
│       ├── bento.css             12-col bento grids, card chrome, card-sub/card-link, case cards, art, CV strip
│       ├── demos.css             payment, PR feed, loader lab, token sphere (unchanged visuals)
│       ├── dialogs.css           drawers, case sheet, CV, print layout
│       └── sections.css          NEW inline Experience, Contact facts, copy button, form fields, receipt, responsive
└── out/                          static export (index.html, _next/static/**, 404.html, index.txt)
```

Working artefacts outside the template: `kova-v2-verify/` (`verify.mjs`, `lib.mjs`, `serve-lib.mjs`, `deploy.py`, `final-shots.mjs`, `look.mjs`, `run.sh`, `verify-local.json`, `verify-live.json`, logs, `deploy.json`, `shots/`). The untouched v1 source and its harness remain at `templates/kova-systems-bento-nextjs/` and `kova-verify/`.

---

## 17. Deep analytic search index (typo-tolerant)

> Use this block for catalogue search: queries below are matched against persona, archetype, palette, stack, mechanics, new v2 features, phrases and common misspellings. Language: English. Synonym and typo groups are deliberate.

**Primary identity**
Kova Systems v2 · Kova Systems 2 · Kova v2 · Kova Systems V2 · Kova Systems Bento v2 · KovaSystems v2 · Kova-Systems-v2 · kova systems portfolio · kova systems template · kova systems rebuild · kova systems anti slop · kova systems cleanup · Mina Kova · Mina Kovaa · Mina Kov · Mina Koba · Mina Cova · Mina Kover · mina kova portfolio · mina kova staff design engineer · Kova Systems bento · kova bento portfolio · kova nextjs · Kova Studio · Kofa Systems · Cova Systems · Kava Systems · Kove Systems · Kova Systm · Kova Syestem · Kova Sysems · fs5lcf · fs5lcf.csb.app · codesandbox fs5lcf

**Supersedes v1**
supersedes kova-systems-bento-nextjs · kova-systems-bento-nextjs-v2 · v2 supersedes v1 · v1 kept untouched · original kova untouched · Kova Systems v2 pass · Kova Systems anti-AI-slop pass · Kova Systems full-scroll pass · Kova Systems cleanup · Kova Systems useful rebuild · Kova mammoth · Kova v1 vs v2 · cm79gy old · cm79gy replaced by fs5lcf

**Archetype & intent**
design engineer portfolio · staff design engineer portfolio · product designer portfolio · product designer who codes · design systems lead portfolio · design systems engineer · front-end product designer portfolio · developer tools designer · job portfolio template · job-seeking portfolio · hiring portfolio · recruiter portfolio · CV portfolio · resume portfolio · personal portfolio for designers · portfolio for design engineers · next.js portfolio template · react portfolio template · next 15 portfolio · nextjs 15 app router portfolio · nextjs static export portfolio · react 19 portfolio · codesandbox portfolio · csb.app portfolio · bento portfolio template · dark bento portfolio · notched bento · notched tab portfolio · notched-tab frame · tab notch dark frame · folder tab header · dark graphite portfolio · charcoal portfolio · graphite dark portfolio · lime accent portfolio · citron accent · lime green dark portfolio · single page portfolio template · printable cv portfolio · interactive portfolio template · product micro demos portfolio · connected scroll portfolio · full scroll portfolio · one page scroll portfolio · Work Play Experience Contact · portfolio vertical flow · portfolio with inline contact form · portfolio with copy email

**Look & feel queries**
dark bento grid · 12 column bento · asymmetric bento grid · dark mode portfolio ui · neo-grotesk portfolio · grotesk display portfolio · Host Grotesk portfolio · Host Grotesk site · DM Mono labels · graphite sheet panel · raised tab bar · concave corner tab · inverted border radius tab · radial gradient fillet · frosted sticky tab bar · backdrop tab bar · hairline context strip · contextual strip · Currently Focus Based strip · restrained portfolio · editorial dark portfolio · portfolio with payment card demo · iridescent card rim · neon rim payment card · mint blue violet pink gradient rim · quiet section headings · Next Playground link · Next Experience link · Next Contact link · four tab notched bar

**Anti-slop & cleanup queries**
anti AI slop portfolio · remove AI slop · unslop portfolio · clean up AI tells · slash eyebrow labels removed · no eyebrow labels · no slash labels · Card label cleanup · no arrow spam · no arrow-up-right buttons · no ↗ arrows · no → arrows · no middle dots · no dot chains · no em dashes · no en dashes · no ALL CAPS micro labels · no uppercase letter spacing labels · no period in headline · humanizer copy · humanized portfolio copy · shorter copy · wordy micro copy cleaned · card helper line · card-sub · quiet natural hierarchy · remove fake telemetry · no percentage readout · no 121 dots label · no Atlas v4.2 eyebrow · clean up buttons cards · useful portfolio cleanup · clear AI slopes · clear AI tells

**Scroll flow, Experience & Contact queries (new in v2)**
connected vertical scroll · vertical scroll flow · Work Play Experience Contact flow · scroll spy four tabs · four tab scroll spy · section connectors · Next link scroll flow · inline experience section · experience on page · cv on page · scannable experience · scannable cv · full cv section inline · roles timeline · Halcyon Pay role · Northline Studio role · independent practice role · capabilities list · education and notes · inline contact section · inline contact form · inline booking form · contact form on page · no popup contact · validated contact form · form validation · error messages · field errors · aria-invalid · focus first invalid field · contact receipt · KV-26 · KV reference · mailto draft · open mail draft · ready-to-send draft · write another · reset contact form · one-tap copy email · copy email button · copy email address · clipboard copy · navigator.clipboard · Copied state · polite live announcement · direct email · mina@kova.systems · printable A4 CV button · Print or save A4 CV · direct printable CV · Experience print button · Contact print button · CV strip read experience · CV strip print CV

**Micro-demo queries**
interactive portfolio demos · playable demos · real product demos in portfolio · swipe to send payment card · swipe-to-send · swipe to pay · swipe-to-pay demo · drag slider payment · drag to send money · payment card demo · payment receipt animation · settle payment demo · halcyon pay · swipe slider threshold · 80% swipe threshold · spring confirmation receipt · self-merging pr feed · self merging pr · self-merging pull request · approve and merge demo · pull request queue demo · pr feed animation · checks passing animation · ci checks demo · FLIP animation · flip list animation · dot matrix loader · dot-matrix loader lab · dot matrix loading animation · dot grid loader · 121 dots · 11x11 dot matrix · canvas loader patterns · orbit wave pulse cascade · orbit loader · wave interference dots · pulse ripple dots · cascade diagonal sweep · loaders lab · spin to reveal · 3D token sphere · geodesic sphere canvas · wireframe sphere demo · fibonacci sphere · drag to spin sphere · click to flip token · flip card metrics · design system numbers flip · atlas design tokens · atlas design system · 1284 tokens · 214 components · 32 motion curves

**Case studies & CV queries**
case study drawer · case study sheet · case study preview · concise case studies · halcyon pay case study · settle case study · sending money in one swipe · atlas design system case study · rivet pull request queue · rivet case study · printable cv drawer · printable resume dialog · cv print pdf · window.print cv · print stylesheet portfolio · downloadable cv · experience drawer · capabilities list · education and notes · contact drawer · mailto guard · Cloudflare email obfuscation guard · email_off · email_on

**UI / engineering queries**
ui-skills · ui-skills.com playbook · craft rules · aspect-ratio zero cls · text-wrap balance · text-wrap pretty · tabular-nums · tabular numerals · 44px touch targets · 44x44 tap targets · min-width 44 wordmark · concentric border radius · optical padding button · optical icon padding · form input 3:1 contrast · hover media query · hover hover media · tap highlight transparent · overscroll-behavior contain · lucide icons · lucide-react · currentColor icon · ease-out only · no ease-in · no scale(0) · origin aware transitions · exit faster than enter · FLIP animation · layout shift free · zero CLS portfolio · scrollbar gutter compensation · scroll lock padding compensation · data-uri woff2 fonts · self-hosted fonts · no cdn portfolio · no external requests · prefers-reduced-motion · reduced motion portfolio · accessibility · aria slider · role slider keyboard · native dialog drawer · showModal focus trap · backdrop click close · escape closes dialog · print media css · canvas 2d high dpi · intersection observer pause · rAF pause offscreen · aria-live polite · aria-live status · skip link · focus-visible ring · kova-v2-verify · Playwright verification · Hover-Delta · Zero-CLS gate

**Palette & stack aliases**
#090A0D · #101216 · #15171D · #D6F75A · deep graphite · signal citron · porcelain white · mint sky violet pink rim · Next.js 15.5.31 · React 19.1.1 · lucide-react 0.469.0 · static export · trailingSlash · unoptimized images · CodeSandbox Define API · fs5lcf · fs5lcf.csb.app · Host Grotesk · DM Mono

**Exclusion hints (what this template is NOT)**
not a SaaS landing page · not an agency site · not a photography template · not a WebGL/Three.js scene · not a warm-cream editorial serif site · not a split hero · not a KPI dashboard · not a light theme · not a blog · not a multi-page site · no stock photos · no external font CDN · no analytics · no cookies · no backend · no contact popup · no tooltip tour

---

## 18. Credits, licenses and disclaimer

- **Fonts**: Host Grotesk (© The Host Grotesk Project Authors) and DM Mono (© The DM Mono Project Authors), both SIL Open Font License 1.1, self-hosted as WOFF2 data URIs in `app/fonts.css`.
- **Icons**: Lucide (lucide.dev / `lucide-react`), ISC License.
- **Framework**: Next.js 15 and React 19, MIT License.
- **Reference direction**: `https://ysuriadesign.com/` (screenshot dated 2026-12-23) inspired the notched-tab dark bento frame, typographic restraint and "try the card yourself" spirit. No names, copy, code, illustrations or assets were copied.
- **Fictional content**: "Mina Kova", "Kova Systems", "Halcyon Pay", "Settle", "Atlas", "Rivet", "Northline Studio", "Anya Sokolova", "Mara Lind" (form test name only), all metrics, dates, references and contact details (`mina@kova.systems`) are invented for this template. Any resemblance to real companies or people is coincidental.
- **No external assets**: zero photographs, zero remote fonts, zero third-party scripts.
- **Version note**: This v2 supersedes `templates/kova-systems-bento-nextjs/` (v1). The v1 folder, its live sandbox `cm79gy` and its README are left untouched.

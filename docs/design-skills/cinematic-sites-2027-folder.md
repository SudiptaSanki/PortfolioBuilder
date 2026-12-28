# 2027 Design Folder & 4-Step Cinematic Sites Pipeline

Captured from Muse's references on 2026-12-24:
- X post: `https://x.com/lwssfxhj/status/2135463881267110356` (*"The only design folder you need in 2027"*)
- YouTube tutorial: `https://youtu.be/bUt1WpDlI6E` (*"This AI Agent Builds $15K Cinematic Websites on Autopilot"*, Jay E | RoboNuggets, Apr 2026)

---

## 1. The 2027 Design Folder (6 Core Resources)

1. **`recordmee.com`** — Curated design showcase videos with Next.js / Tailwind code downloads, `DESIGN.md` files, and AI-ready copy prompts (credit-gated for exclusive prompts; inspiration browseable).
2. **`design.recordmee.com`** — Recordmee's 3D, motion, and UI component prompt library for adding depth, lighting, and material precision.
3. **`skill.launchpad.com`** *(linked as `lounchpad.com` in the post)* — Design skills & creative asset directory for steering AI coding agents toward studio-grade layouts.
4. **`ui-skills.com`** — Open curated agent skills for design engineers:
   - Routing & auditing: `ui-skills-root` (ibelick), `improve-ui` (ibelick), `improve-animations` (emilkowalski), `improve-react` (millionco), `improve` (shadcn), `ui-research` (emilkowalski)
   - Craft & motion: `frontend-design` (anthropics), `better-ui` (jakubkrehel), `impeccable` (pbakaus), `gpt-tasteskill` (Leonxlnx), `transitions-ds` (Jakubantalik), `interaction-design` (wshobson), `frontend-ui-engineering` (addyosmani), `context-dev-taste` (context-dot-dev)
   - **`DESIGN.md` bank** of real production systems (Vercel, Mintlify, Firecrawl, Amplitude, Clerk, Oxide Computer, Nuxt, Atlassian, Ant Design, etc.).
   - **4 Mandatory `ui-skills.com` Playbook Rules**:
     1. **Zero-CLS Aspect Ratio**: always declare `aspect-ratio` on media containers so layout never shifts on load.
     2. **Typographic Balance**: `text-wrap: balance` on headings, `text-wrap: pretty` on body copy.
     3. **Tabular Numerals**: `font-variant-numeric: tabular-nums` on every price, date, index, table, or counter.
     4. **44px Touch Targets**: every interactive button, tab, icon link, and nav control is at least `44×44px`.
5. **`recent.design`** — Daily curated gallery of standout web, logo, and interaction inspiration.
6. **`lucide.dev`** — Clean, tree-shakable, stroke/size-customizable SVG icon system (official packages for React, Vue, Svelte, Solid, Angular, Astro, Preact).

---

## 2. Jay E | RoboNuggets' 4-Step "Cinematic Sites" Pipeline

Adapted cleanly for our local + `csb.app` workflow (with Radical Restraint — zero HUD clutter):

### Step 1 — Brand Analysis Card (`brand-card.html`)
Before building the site, extract and stage a single clean visual Brand Card summarizing:
- Brand identity, industry, tagline, suggested hero line
- Exact color palette (60-30-10 tokens, contrast ratios)
- Typography pairing (plus tasteful native script accents when culturally appropriate — always verified for accurate meaning)
- Overall theme & motion direction

### Step 2 — Cinematic Hero Scene (Still → Video → Scroll-Scrubbed Frames)
- Propose 3 concrete physical hero concepts tied to the subject (e.g., ingredients settling into a steaming ramen bowl with a smooth push-in, a perfume bottle blooming into flowers, a room unpacking from boxes).
- Generate/source a clean still keyframe first, then animate it into a smooth short video (`media-generation` skill), keeping camera motion steady (reject shaky clips).
- Run a **frame-by-frame QA check** before shipping so there are no warp glitches, copy mismatches, or cut-off subjects.
- Extract sequential WebP frames and map vertical scroll progress directly to frame index on a crisp `<canvas>` (with a static fallback poster for `prefers-reduced-motion`).

### Step 3 — Modular Cinematic Site Build
Pair the scroll-scrubbed hero with modular, interactive sections (never flat repetitive card grids):
- **Hover-Expanding Accordion Slider** *(most-replayed moment at 12:19 in the video)*: horizontal panels on desktop (vertical stack/accordion on mobile) that smoothly expand on hover/focus/tap to showcase menu items, case studies, or product lines.
- **Kinetic & Reveal Typography**: scroll-triggered line reveals, subtle typewriter/scramble accents only where they fit the tone.
- **Cursor Image Trail** *(optional on editorial/creative builds)*: desktop-only subtle trail of subject photos on pointer move.
- **3D Flip Cards**: crisp interactive flip cards for testimonials, tasting notes, or story details.
- **SVG Draw Animations**: delicate hairline paths drawn on scroll where organic/botanical craft belongs.
- Enforce **all 4 `ui-skills.com` playbook rules** + **Lucide icons** + **Radical Restraint** (wordmark + quiet nav + 1 hero line/CTA; zero floating HUD pills, fake coordinates, or KPI walls).

### Step 4 — Deploy & Live Multi-Viewport Verify
- Build cleanly on any fitting tech stack (React 18, Vue 3.5, Next.js 15, Svelte 5, Astro, or vanilla HTML/CSS/JS).
- Deploy live to `csb.app`, verify desktop (`1440×900`), mobile (`390×844`), landscape (`844×390`), and `prefers-reduced-motion`, confirm `0px` horizontal overflow, `0` console/app errors, Hover-Delta & Zero-CLS pass, and inspect real live screenshots before delivery.

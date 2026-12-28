# Editorial Outlined-Portrait & Podcaster Genre Skill (2026-12-23)

> A dedicated, ultra-minimal portfolio system for **Podcasters, Interview Hosts, Keynote Speakers, Documentary Filmmakers, Founders, and Executive Coaches** — built around real copyright-free human portraits, crisp sticker contours, tucked editorial typography, and delicate hairline tracking threads.

## Core Visual Anatomy
1. **Solid Matte Dark Ground**: Deep, rich, non-gradient canvas (not cluttered stock backgrounds).
2. **Real Copyright-Free Human Cutout**:
   - Source from **Pexels / Unsplash** (verified HTTP 200 & license-free; never copy copyrighted video subjects).
   - **Framing gate before `rembg`**: verify **generous headroom** (entire head & hair cleanly inside the frame — never flat-cropped at the top edge) and **intact shoulders/arms** (no missing chunks or clipped sleeves). Always visually inspect the baked contour cutout PNG/WebP before building.
   - Run `rembg` to extract a clean transparent cutout; inspect enclosed hair/collar/arm gaps so zero gray halos remain.
   - Apply a **cool or warm desaturated editorial grade** matched to the ground.
   - Add a **crisp `2.5–3px` solid contour outline** around the silhouette (white/bone/pearl sticker stroke via clean SVG `feMorphology` / `feFlood` filter or pre-baked contour PNG/WebP).
3. **Typography-on-Human Lockup**:
   - Pair **one flowing calligraphy script / delicate italic serif** (lead or punchline word: *"You"*, *"Yes"*, *"Clarity"*, *"Quiet"*, *"Lead"*) with **tight bold italic uppercase condensed sans** stacked cleanly in the negative space beside or slightly behind the shoulder.
   - Keep **zero box backgrounds** behind the text — let contrast and depth carry it.
4. **Hairline Tracking Threads**:
   - Ultra-thin `0.75–1px` dashed/solid lines with tiny dots connecting 2–3 subtle anchor points (collar, shoulder, headline corner) responding gently to pointer drift.
   - Never inflate this into a dashboard, telemetry widget, or fake data readout.
5. **Radical Restraint Hero**:
   - Wordmark top-left, quiet `INDEX` / `MENU` top-right, outlined portrait, tucked lockup, hairline threads, and 1 subtle `SCROLL` cue. Everything else moves below the fold or into clean `<dialog>` sheets.

## Eight Ready Color Combinations (Rotate — Never Repeat Back-to-Back)
| # | Ground | Portrait Contour | Hairline / Accent | Best Archetype |
|---|---|---|---|---|
| 1 | Matte Obsidian `#060607` | Crisp White `#FFFFFF` | Crimson `#DC2626` | Podcaster / Interview Show |
| 2 | Deep Forest Slate `#0B1F1B` | Warm Bone `#F3F0E6` | Champagne Gold `#D4AF37` | Keynote Speaker / Strategist |
| 3 | Midnight Cobalt `#0A1526` | Glacier White `#EEF4FF` | Electric Ice Cyan `#38BDF8` | Documentary Filmmaker |
| 4 | Deep Burgundy Plum `#1E0B14` | Soft Pearl `#FAF4F6` | Rose-Copper `#E5A38F` | Executive Coach / Advisor |
| 5 | Charcoal Espresso `#161210` | Warm Ivory `#F5EFE6` | Amber Brass `#D99B26` | Investigative Audio / Author |
| 6 | Deep Petrol Teal `#081C21` | Mist White `#ECF6F8` | Signal Mint `#2DD4BF` | Tech / Founder Podcast |
| 7 | Graphite Ash `#14161A` | Pure White `#FFFFFF` | Electric Lime `#B8F236` | Sports / Culture Host |
| 8 | Abyssal Indigo `#0F1026` | Cool Silver `#E9ECF8` | Soft Coral `#FB7185` | Duo Co-Hosts / Talk Show |

## Podcaster Genre Essentials (Below the Fold / Click-to-Open Sheets)
- **Episode Index**: Clean numbered list (`EP 01`–`EP 12`) with guest name, runtime, topic tag; clicking opens a lean episode sheet (show notes, key timestamps, playable Web Audio preview stub, transcript snippet).
- **Notable Guests Strip**: Quiet typographic names or clean portrait avatars.
- **Show Format & Reach Sheet**: Clean, honest audience/format overview (no bloated hero KPI spam).
- **Sponsorship & Guest Inquiry `<dialog>`**: Validated form with option to pitch a guest, book a live show, or inquire about sponsoring.

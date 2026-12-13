# Soraia Glass

A four-page template for an architectural glass studio in Marinha Grande, Portugal —
dichroic prisms, cast fins and kiln-formed panels for facades, screens and balustrades.
Static HTML, CSS and vanilla JavaScript, one vendored three.js r160 scene, no build step,
no package manager, no external requests.

**Live:** https://67kdsc.csb.app/  ·  **Editor:** https://codesandbox.io/s/67kdsc

## Pages

| File | What it does |
| --- | --- |
| `index.html` | **Modular blueprint grid hero.** An architectural hairline sheet with a full-width ledger of four glass families; hovering or focusing a row projects that family as a live three.js r160 dichroic prism sculpture in the framed stage panel — prisms refracting a lit mullion wall — and rewrites the annotation card beside it. No left-text/right-image split. Below: the studio statement, a four-cell program index, installed work, and a **pour-scroll annealing gauge** (a kiln climbs 20 → 620 → 38 °C as you scroll, gauge filling and phase text and cycle table following), **kiln-cycle toasts** at three points in the cycle, and a non-blocking **glass-harp Web Audio chime** toggle in the header. |
| `prisms.html` | Sixteen sections as **transparent SVG cutouts** on the sheet's own grid (no card fill behind the glass), filter **chips** with counts, two **range sliders** (refractive index up to 1.90, thickness up to 38 mm) that actually filter, **pagination** at 8 per page, a real first-paint **skeleton**, an **empty state** with reset, **breadcrumbs**, and a section **dialog** that becomes a bottom sheet below 820 px (Esc, backdrop click, focus returned). |
| `refraction.html` | A 26 × 12 **dispersion heat map** with three colour modes (λ nm / Δ° / IOR), pointer scrubbing and arrow-key movement plus a live readout panel; an **ASCII caustic** that redraws itself left to right on scroll with a replay button; a **badge whose pupils follow the pointer** and blink; a **tooltip** on two glass terms and a dismissible **popover** on dispersion; and a keyboard-scrollable **carousel of six dichroic finishes** with progress bar. |
| `commission.html` | A **three-step stepper** (program → glass → contact) with per-step validation, five program cards, a **live estimate** in the sticky summary, two **toggle switches** (laminated safety +€65/m², UV interlayer +€38/m²) that change the number, a **validated form** (blur + submit, `aria-invalid`, plain-language errors), a **success panel** with reference and recap, and a five-item **accordion**. `?spec=<id>` prefills the program and finish from a section. |

## Palette

| Role | Hex | Use |
| --- | --- | --- |
| Deep Prussian | `#061326` | Dark sheets, hero, footer, summary |
| Prussian steps | `#08192F` → `#16375A` | Panels, dialog, elevation |
| Frost White | `#F8FAFC` | Alternating light bands, type on dark |
| Iridescent Cyan | `#06B6D4` | Primary CTA, active states, beam accents |
| Amber-Gold | `#F59E0B` | Secondary accent, kiln heat, focus ring |

Type: **Switzer** (display/UI) and **Commit Mono** (sheet numbers, labels, data), both
self-hosted and inlined as `data:` URIs in `assets/css/fonts.css` so the site stays a
text-only deploy.

## Structure

```
soraia-glass/
├── index.html  prisms.html  refraction.html  commission.html
├── sandbox.config.json            { "template": "static" }
└── assets/
    ├── css/  fonts.css  base.css  home.css  catalog.css  refraction.css  commission.css
    └── js/   site.js (header, drawer, reveal, toasts, chime)
               home.js  hero3d.js (three r160 sculpture)
               prism-art.js (data + cutout SVG)  catalog.js
               refraction.js  commission.js
    └── vendor/ three.module.min.js (r160)
```

## Notes

- Zero horizontal overflow verified at 1440 × 900, 390 × 844 and 844 × 390, all four pages.
- `prefers-reduced-motion` stops the prism spin, the ASCII sweep and the badge blink, and
  keeps every panel visible.
- The only moving parts are the sculpture, the kiln gauge and the badge; every control is
  wired (chips, sliders, pagination, dialog, modes, replay, carousel, stepper, switches,
  accordion, copy reference).
- Copy, drawings and the studio itself are fictional; measurements are plausible, not real.

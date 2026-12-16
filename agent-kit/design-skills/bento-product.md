# Design Skill: Bento Product

Use for indie founders, SaaS makers, product engineers, mobile app builders, and analytics specialists.

## Palette Tokens (60-30-10)
- Background (60%): `#09090b`
- Surface (30%): `#121216` with subtle inner top border highlight (`rgba(255, 255, 255, 0.06)`)
- Primary Text: `#f4f4f5`
- Muted Text: `#a1a1aa`
- Accent (10%): `#3b82f6` (or `#22c55e`), text on accent `#ffffff`

## Bento Composition Rules
- Mix card spans (`2x1` hero metric + `1x1` stacked stats + `1x2` vertical release feed) so tiles never look identical.
- Every card shows real concrete proof: a sparkline metric, live UI mockup fragment, or shipped project link.
- Keep animations fast (`180ms-240ms` ease-out) and avoid overlapping sticky widgets.

## Recommended Effects Shelf Pairing
- Layout: `Bento & Pricing` (asymmetric bento grid, KPI sparkline cards)
- Micro-interactions: `Buttons` and `Badges & Chips` (status pills with zero `animate-pulse` fluff)
- Galleries: `Sliders` (before/after comparison slider for product redesign case studies)

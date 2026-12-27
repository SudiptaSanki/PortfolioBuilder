---
name: portfolio-upscaler
description: Upscale any existing website or portfolio UI by auditing it with UnslopMe, choosing a non-split hero architecture and measured 60-30-10 color system, applying human copy rules, and pulling real sections and components from Portfolio Builder.
---

# Portfolio Upscaler Skill

Use this skill when a user wants to upgrade, unslop, redesign, or harden a portfolio, landing page, or web UI using both **UnslopMe** and **Portfolio Builder**.

## Workflow

1. **Audit first (design, copy, craft, security):**
   Run the unified CLI against the target folder or HTML file:
   ```bash
   node plugins/portfolio-upscaler/bin/upscale.js <target> --brief "<role, mood, stack>"
   ```
   Or call the paired MCP servers (`unslopme` + `portfolio-builder`):
   - `audit_unslop` and `audit_security` (UnslopMe)
   - `check_copy_humanizer` (UnslopMe)
   - `search_templates`, `get_template_code`, and `recommend_portfolio_stack` (Portfolio Builder)

2. **Fix high-severity issues before adding flair:**
   - Replace generic 50/50 split heroes with one of the 8 non-split architectures from `suggest_hero_architecture`.
   - Swap purple/indigo default gradients, fake telemetry pills, sparkle icons, and decorative pulses for a measured 60-30-10 palette (`suggest_palette`) verified for WCAG contrast.
   - Strip em-dashes, negative parallelisms, hype buzzwords, and fabricated stats/testimonials.
   - Fix all failing points from `audit_security` (leaked client secrets, missing privacy link, unthrottled forms, third-party font CDNs when self-hosting is required).

3. **Borrow proven craft from the repository:**
   - Read the matched style guide under `agent-kit/design-skills/<skill>.md` and `docs/design-skills/master-template-architecture.md`.
   - Pull verified reference sections from `referenceTemplates` (never use quarantined templates listed in `registry/featured.json` `excludedFromShowcaseIds`).
   - Add missing motion, shader, or interactive controls from `showcase/public/component-packs/` (12 packs) or the Effects Shelf (7,357 pieces).

4. **Verify before shipping:**
   - Check `1440x900`, `768x1024`, and `390x844` for 0px horizontal overflow, readable contrast, and reduced-motion behavior.
   - Confirm interactive controls have visible hover and focus states.
   - Re-run `node plugins/portfolio-upscaler/bin/upscale.js <target>` and aim for score `>= 85` with zero failed security checks.

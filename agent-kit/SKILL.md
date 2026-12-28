---
name: portfolio-builder
description: Build and customize production portfolio sites, components, and multi-shard deployments using Portfolio Builder's 1,050 verified templates, 7,357 UI components, 20 packs, design skills, and MCP server.
---

# Portfolio Builder Agent Skill

Use this skill whenever an AI coding agent builds a portfolio website, scaffolds sections, selects motion or UI components, or configures the Portfolio Builder repository.

## 1. Workflow Order

1. **Discover first via MCP tools:**
   - Call `recommend_portfolio_stack` with the user's profession, tone, and stack brief.
   - Or call `search_templates` (supports color, style, role, stack) and `list_component_taxonomy` to inspect verified categories and standalone packs.
2. **Inspect real code before scaffolding:**
   - Call `get_template_code` to read the matching template's `template.json`, `index.html`, CSS, and JS files instead of inventing layout patterns from scratch.
   - Call `get_agent_kit_item` to load one matching Design Skill, vertical Prompt, and Assembly Recipe.
3. **Preserve architectural contracts:**
   - **Subpath-safe URLs:** Every static template deploys under `<provider-domain>/<category>/<role>/<slug>/`. Always use relative paths (`./style.css`, `./app.js`, `../shared/asset.webp`), never domain-root `/style.css` links.
   - **Frame embedding & caching:** Keep custom headers free of `X-Frame-Options: DENY` or `SAMEORIGIN` when publishing to shared static shards so live showcase previews render cleanly.
   - **No AI slop:** Avoid generic violet-blue neon gradients, decorative sparkle badges, uppercase micro-eyebrow pill clutter, fake testimonial metrics, and em-dashes in UI copy.

## 2. MCP Tools Reference

| Tool | Purpose |
| --- | --- |
| `search_templates` | Typo-tolerant semantic search across 1,050 templates by keyword, category, stack, tone, color, or style. |
| `get_template_code` | Read `template.json` and source files (`index.html`, CSS, JS) safely from a matching template ID or path. |
| `list_component_taxonomy` | List the 6 top-level groups, 26 Effects Shelf categories (7,357 pieces), 20 multi-stack packs, motion demos, symbols, and palettes. |
| `search_components` | Search component categories, sample modules, and standalone packs by keyword or type (`css`/`js`). |
| `recommend_portfolio_stack` | Map a short project brief to top matching templates, recommended component categories, a Design Skill, and a Recipe. |
| `get_agent_kit_item` | Retrieve any Design Skill, Prompt blueprint, or Assembly Recipe markdown file from `agent-kit/`. |

## 3. Quality Gate Before Delivery

- Verify contrast (`>= 4.5:1` body text, `>= 3:1` UI controls) on the chosen background/surface/accent palette.
- Respect `prefers-reduced-motion: reduce` for any GSAP, canvas, or WebGL animations.
- Keep main content accessible without heavy initial bundle waterfalls on slow mobile networks.

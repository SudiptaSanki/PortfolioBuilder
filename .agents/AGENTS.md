# Portfolio Builder Guidelines & Rules

## Asset & Image Management Rules

1. **Permanent Asset Storage**:
   - All image assets (backgrounds, project screenshots, avatars, mockups, gallery images) MUST be stored in the dedicated external assets repository:
     `https://github.com/Alex-DevDrift/Assets/tree/main/portfoliobuilders/images`
   - Image URLs used in template HTML, CSS, JS, and `showcase/src/data/templates.json` MUST follow the exact format:
     `https://raw.githubusercontent.com/Alex-DevDrift/Assets/refs/heads/main/portfoliobuilders/images/<filename>`
   - Do not mix `/main/` and `/refs/heads/main/` variants for the same asset.

2. **No Unsplash / External Links as Dependencies**:
   - Avoid direct Unsplash/third-party image URL dependencies in final production templates to prevent broken links or quota exhaustion.
   - Do NOT store large raw image files directly in the main `PortfolioBuilder` repository to keep git clone sizes small and prevent quota exhaustion.

3. **Template Preview Property Requirement**:
   - Every single template defined in `showcase/src/data/templates.json` MUST have a valid `"preview"` attribute pointing to a hosted image URL on `Alex-DevDrift/Assets`.
   - Never leave `"preview"` blank or missing when creating or adding new portfolio templates.
   - Preserve `"preview"` from each template's `template.json` through `scripts/build-registry.js` so showcase cards paint static WebP thumbnails before loading live iframes.

4. **Syncing Templates**:
   - Templates live under `templates/static/{html,react,vue,nextjs}/<category>/<role>/<slug>/`. `showcase/public/templates/` does NOT exist.
   - After changing templates or `registry/featured.json`, run `npm run build` (`load-balancer snapshot`, `build-registry`, `build-ai-discovery`, `showcase` static export), `npm run validate:all`, and `npm run test:all`. External shards deploy via `.github/workflows/deploy-shards.yml` / `scripts/stage-provider.js`.

## Template Audit & Remediation Rules

5. **Verify Live Before Bulk Template Edits**:
   - Never mass-modify, consolidate, or delete templates under `templates/` without first delivering a grouped report with complete live `https://` preview links and receiving explicit user approval of which templates to update.
   - Separate runtime asset/copy defects (HTML/CSS/JS loaded in the browser) from metadata-only issues (`template.json`, `CREDITS.md`), and verify JS strings (`\u2014`, awards, metrics) directly instead of trusting catalog tags alone.

## Hosting & Shard Zero-Identity Rulebook

6. **Template Shards Hold Zero Independent Identity (Root Redirect Only)**:
   - `https://portfoliobuilders.pages.dev/` is the ONLY public Showcase, catalog, search, and brand page.
   - Template hosting shards (`portfolio4builders.web.app`, `portfolio4builders.vercel.app`, `portfolio4builders.netlify.app`, `templates-01.portfoliobuilders.pages.dev`, `sudiptasanki.github.io/PortfolioBuilder`, `portfoliobuilders.workers.dev`, and any future shard accounts) exist ONLY to serve template subpaths (`/<category>/<role>/<slug>/...`).
   - NEVER render a directory listing, link list, search bar, pool name, or standalone landing page on any shard root (`/`).
   - Every shard root (`/` and `/index.html`) MUST redirect immediately to `https://portfoliobuilders.pages.dev/` via provider-level HTTP 301/308 redirects plus a zero-link HTML fallback, `robots.txt` (`Disallow: /`), and `X-Robots-Tag: noindex, nofollow`, while preserving HTTP 200 and `frame-ancestors` headers on all template subpaths.
   - Full policy and checklist: `docs/architecture/HOSTING-AND-SHARD-RULEBOOK.md` (enforced by `tests/deploy-plan.test.js`).

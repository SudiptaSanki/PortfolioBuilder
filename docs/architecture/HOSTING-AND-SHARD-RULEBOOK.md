# Hosting & Shard Zero-Identity Rulebook

This rulebook governs how Portfolio Builder deploys templates across Cloudflare Pages, Firebase Hosting, Vercel, Netlify, GitHub Pages, and Cloudflare Workers. Every maintainer, contributor, and coding agent MUST follow these rules without exception.

## Rule 1: One Canonical Showcase Identity

- The ONLY public home, brand identity, search gallery, catalog, Labs studio, and documentation site for Portfolio Builder is:
  `https://portfoliobuilders.pages.dev/`
- All secondary domains and subdomains (claimed Cloudflare Pages redirect domains in `claimed-subdomains.md`) exist solely as HTTP 301 redirects to `https://portfoliobuilders.pages.dev/`.

## Rule 2: Template Shards Hold Zero Independent Identity

Every template hosting shard is an invisible static/runtime asset host for individual template subpaths and NOTHING ELSE:

| Shard ID | Domain | Purpose | Root `/` Behavior |
| --- | --- | --- | --- |
| `firebase-static-01` | `https://portfolio4builders.web.app` | React/Vue/HTML SPAs | HTTP 301 -> `https://portfoliobuilders.pages.dev/` |
| `vercel-runtime-01` | `https://portfolio4builders.vercel.app` | Next.js templates | HTTP 308 -> `https://portfoliobuilders.pages.dev/` |
| `netlify-static-01` | `https://portfolio4builders.netlify.app` | Vue/Svelte/React static | HTTP 301 -> `https://portfoliobuilders.pages.dev/` |
| `cloudflare-static-01` | `https://templates-01.portfoliobuilders.pages.dev` | Heavy >= 1 MB / 3D static | HTTP 301 -> `https://portfoliobuilders.pages.dev/` |
| `github-pages-01` | `https://sudiptasanki.github.io/PortfolioBuilder` | Lightweight static HTML | Instant redirect -> `https://portfoliobuilders.pages.dev/` |
| `cloudflare-edge-01` | `https://portfoliobuilders.workers.dev` | Non-Next.js edge SSR | HTTP 301 -> `https://portfoliobuilders.pages.dev/` |

### Strictly Forbidden on Any Template Shard Root

- NEVER render a shard directory listing, template link list, search bar, pool name (e.g., "Firebase Hosting Pool 01"), navigation menu, or standalone homepage on `/`.
- NEVER place `<a href>` links on the root redirect page of a shard.
- NEVER create separate Showcase clones on Vercel, Netlify, Firebase, or GitHub Pages.

## Rule 3: Mandatory Multi-Layer Redirect & No-Index Controls

Every template shard MUST enforce all four layers together:

1. **Provider/Edge HTTP Permanent Redirect (`/` and `/index.html` only):**
   - Firebase (`firebase.json`): `hosting.redirects` with `source: "/"` and `source: "/index.html"` -> `https://portfoliobuilders.pages.dev/` (`type: 301`).
   - Vercel (`vercel.json`, `deploy/vercel/vercel.json`, `deploy/vercel/prebuilt.vercel.json`): `redirects` with `source: "/"` and `source: "/index.html"` -> `https://portfoliobuilders.pages.dev/` (`permanent: true`).
   - Netlify (`netlify.toml` + `_netlify_out/_redirects`): `/ https://portfoliobuilders.pages.dev/ 301!` and `/index.html https://portfoliobuilders.pages.dev/ 301!`.
   - Cloudflare Pages Static Pool (`_cf_out/_redirects`): `/ https://portfoliobuilders.pages.dev/ 301` and `/index.html https://portfoliobuilders.pages.dev/ 301` (and omit root `index.html` so `_redirects` fires at the edge).
   - Cloudflare Workers (`deploy/cloudflare-workers/src/index.ts`): HTTP `301` to `https://portfoliobuilders.pages.dev/` for non-`/health` and non-`/edge/` requests.
2. **Minimal Silent HTML Fallback (`scripts/stage-provider.js -> writeShardRootRedirect`):**
   - For GitHub Pages (which has no server `_redirects`) and as a fallback on Firebase/Vercel/Netlify, root `index.html` contains ONLY `<meta name="robots" content="noindex, nofollow">`, `<link rel="canonical" href="https://portfoliobuilders.pages.dev/">`, `<meta http-equiv="refresh" content="0;url=https://portfoliobuilders.pages.dev/">`, `<script>window.location.replace("https://portfoliobuilders.pages.dev/");</script>`, and an empty `<body></body>`.
3. **Crawler Isolation (`robots.txt` + `X-Robots-Tag`):**
   - Every staged shard root emits `robots.txt` containing `User-agent: *` and `Disallow: /`.
   - Provider headers set `X-Robots-Tag: noindex, nofollow` so search engines never index raw shard hostnames separately from `portfoliobuilders.pages.dev`.
4. **Never Redirect Template Subpaths:**
   - Root redirect rules MUST match ONLY exact `/` and `/index.html` (never wildcard `/*` splat on a shard that hosts templates). Every deployed template under `/<category>/<role>/<slug>/index.html` MUST return HTTP 200 with `Content-Security-Policy: frame-ancestors 'self' https://*.pages.dev https://*.portfoliobuilders.dev https://sudiptasanki.github.io http://localhost:*`.

## Rule 4: Adding Any Future Shard Account

When adding a new shard account (for example `firebase-static-02`, `vercel-runtime-02`, `netlify-static-02`, or `cloudflare-static-02`):

1. Copy the exact root `/` + `/index.html` redirect rules and `X-Robots-Tag: noindex, nofollow` header from this rulebook into the shard's provider config.
2. Stage all output exclusively through `scripts/stage-provider.js` (never hand-write a shard homepage).
3. Disable direct Git auto-builds on Vercel and Netlify so only `.github/workflows/deploy-shards.yml` deploys pre-staged output.
4. Keep prebuilt `dist/` or `out/` tracked in Git for static framework templates (never commit `node_modules/` or `.env*`).

## Rule 5: Automated Enforcement Gate

`tests/deploy-plan.test.js` runs in `npm run test:all` and CI (`ci-reusable.yml`) on every commit and PR to verify:

- `firebase.json`, `vercel.json`, `deploy/vercel/prebuilt.vercel.json`, `deploy/vercel/vercel.json`, and `netlify.toml` all define permanent root redirects to `https://portfoliobuilders.pages.dev/` and `X-Robots-Tag: noindex, nofollow`.
- `writeShardRootRedirect()` emits zero `<a>` links, zero directory lists, zero search inputs, zero pool branding, `robots.txt` (`Disallow: /`), and canonical redirect metadata pointing to `https://portfoliobuilders.pages.dev/`.

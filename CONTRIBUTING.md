# Contributing to Portfolio Builder

Portfolio Builder is an open-source portfolio template directory, UI component workbench, and browser tool collection built to scale across free hosting tiers. New templates, component packs, and tools are discovered automatically through the centralized registry without editing React listings by hand.

## Git Branching Policy

All standard contributions target the `develop` branch, never `main`.

1. Fork and clone the repository.
2. Create a feature branch from `develop`:
   ```bash
   git checkout develop
   git pull origin develop
   git checkout -b feature/<short-topic>
   ```
3. Run local validation and tests before opening a pull request:
   ```bash
   npm run validate:all
   npm run test:all
   ```
4. Open a Pull Request targeting `develop`. Production releases are promoted from `develop` to `main` via `release/*` branches.

For release, hotfix, and branch protection rules, see [docs/architecture/GIT-WORKFLOW-AND-RELEASES.md](docs/architecture/GIT-WORKFLOW-AND-RELEASES.md).

## Contributor CLI Commands

| Command | Purpose |
| --- | --- |
| `npm run submit:template` | Scaffold a Core, Track 1, or Track 2 portfolio template |
| `npm run submit:component` | Scaffold a standalone component pack (`pack.json`) or browser tool (`tool.json`) |
| `npm run registry:build` | Discover all templates, packs, and tools and update centralized registry manifests |
| `npm run registry:check` | Verify generated registry files are strictly in sync with source manifests |
| `npm run dedup:check` | Run hybrid Layer 1 deterministic + Layer 2 AI similarity scan on changed items |
| `npm run validate:all` | Run template validation, component validation, registry check, and duplicate check |
| `npm run test:all` | Run unit tests (registry, similarity, adaptive LLM router) and shard tests |

## Choose Your Template Submission Track

### Core Shared Hosting (Lightweight Static HTML/CSS/JS)
Best for pure static HTML/CSS/JS templates under 1 MB using strictly relative asset paths (`./style.css`, `./script.js`).

1. Run:
   ```bash
   npm run submit:template
   ```
   Choose `core` to create `templates/static/html/<category>/<roleSlug>/<slug>/` with `template.json` and starter files.
2. Customize your HTML, CSS, and JS files (no `node_modules/`, no `.env`, single files <= 5 MB).
3. Run `npm run validate:all` and open a PR targeting `develop`.

### Track 1: Code Merged in This Repo + Hosted on Your Own Account
Best when you want visitors to browse your source code inside `PortfolioBuilder` while you host the live site on your own Vercel, Netlify, Cloudflare Pages, Firebase, GitHub Pages, or custom domain.

1. Run `npm run submit:template` and choose track `1` (or run `npm run community:init`).
2. Copy your source files into `templates/<rendering>/<stack>/<category>/<roleSlug>/<slug>/` (omit `node_modules/` and `.env`; max 15 MB total, 5 MB per file).
3. Run `npm run validate:all` and open a PR targeting `develop`. Our stagers skip contributor-hosted entries so your live domain stays under your own account with attribution to `@your-handle`.

### Track 2: Manifest-Only Submission (`registry/community/`)
Best when you already maintain an open-source portfolio in your own public repository and do not want to duplicate source files here.

1. Run `npm run submit:template` and choose track `2` to create `registry/community/<your-github-handle>/<slug>.json`.
2. Run `npm run validate:all` and open a PR targeting `develop`.

## Submitting Component Packs & Browser Tools

Component packs (`showcase/public/component-packs/<slug>/pack.json`) and browser tools (`showcase/public/dev-tools/<slug>/tool.json`) are discovered automatically when `npm run registry:build` runs.

```bash
npm run submit:component
npm run validate:all
```

See [docs/contributing/component-submission.md](docs/contributing/component-submission.md) for manifest fields and examples.

## Duplicate Detection & Variation Policy

Every PR runs our two-layer duplicate detection engine:

1. **Layer 1 (Deterministic):** Checks SHA-256 code bundle hashes, HTML DOM skeleton shingles, token-stripped CSS layout architecture (catching color/font-only reskins), behavioral/library signatures, and metadata.
2. **Layer 2 (Semantic AI Review):** Invoked only when a submission falls in the ambiguous similarity band (`35%` to `97%`). Distinguishes exact duplicates, near duplicates, valid variations, reusable components, and genuinely new designs.

Exact duplicates fail CI automatically. Valid variations with distinct layouts, use cases, or interactions are never auto-deleted; they are surfaced for maintainer review in the PR report and `/admin/` dashboard.

## Allowing Live Iframe Previews (Contributor-Hosted)

CI automatically detects `X-Frame-Options` and `Content-Security-Policy` headers (`deployment.embeddable`). If your site blocks framing, the Showcase displays a clean fallback card and opens your live URL in a new tab. To allow embedded previews on `https://portfoliobuilders.pages.dev`:

**Vercel (`vercel.json`):**
```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "Content-Security-Policy", "value": "frame-ancestors 'self' https://*.pages.dev https://portfoliobuilders.pages.dev http://localhost:*" }
      ]
    }
  ]
}
```

**Netlify / Cloudflare Pages (`_headers`):**
```text
/*
  Content-Security-Policy: frame-ancestors 'self' https://*.pages.dev https://portfoliobuilders.pages.dev http://localhost:*
```

## Ownership & Link-Rot Guard

- **Zero Credentials:** We never ask for your Vercel, Netlify, Cloudflare, or Firebase keys.
- **Weekly Health Check:** A scheduled GitHub Action probes external URLs weekly and opens an automated PR against `develop` when any live URL fails 3 consecutive checks, switching its status to `broken` with a `Code only` fallback instead of showing a dead preview.
- **Detailed Guides:** See [docs/contributing/template-submission.md](docs/contributing/template-submission.md), [docs/contributing/component-submission.md](docs/contributing/component-submission.md), and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

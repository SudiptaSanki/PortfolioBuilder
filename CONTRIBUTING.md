# Contributing to Portfolio Builder

Portfolio Builder is an open-source portfolio directory and UI component library designed to scale cleanly across free hosting tiers. Developers can contribute either through our shared hosting shards or by keeping full ownership on their own personal hosting account.

---

## Choose Your Submission Track

### Track 1: Code Merged in This Repo + Hosted on Your Own Account
Best when you want visitors to browse your source code directly inside `PortfolioBuilder` while you keep hosting the live website on your own Vercel, Netlify, Cloudflare Pages, Firebase, GitHub Pages, or custom domain.

1. Fork and clone the repository.
2. Run the interactive generator:
   ```bash
   npm run community:init
   ```
   Choose **Track 1** to generate `templates/<rendering>/<stack>/<category>/<role>/<slug>/template.json` with:
   - `deployment.type: "contributor-hosted"`
   - `deployment.managedBy: "contributor"`
   - `deployment.shard: "contributor-external"`
   - `deployment.liveUrl: "https://your-live-domain"`
3. Copy your source files into that folder (do **not** commit `node_modules/` or `.env` files; max 15 MB total, 5 MB per file).
4. Validate and compile locally:
   ```bash
   npm run validate
   npm run catalog:generate
   ```
5. Open a Pull Request. Our stagers strictly skip contributor-hosted entries, so your site stays 100% under your own account while appearing live in the Showcase with credit to your `@github` handle.

### Track 2: Manifest-Only Submission (`registry/community/`)
Best when you already maintain an open-source portfolio in your own public GitHub, GitLab, or Codeberg repo and do not want to duplicate source files here.

1. Run:
   ```bash
   npm run community:init
   ```
   Choose **Track 2** to create `registry/community/<your-github-handle>/<slug>.json` linking your public repository (`source.repository`), OSI open-source `license`, and live HTTPS `deployment.liveUrl`.
2. Run `npm run validate` and `npm run catalog:generate`, then submit a Pull Request.

### Core Shared Hosting (Optional for Lightweight Static HTML)
If your submission is a lightweight pure static HTML/CSS/JS template (`< 1 MB`) using strictly relative asset paths (`./style.css`) and you prefer not to manage hosting, omit external hosting and assign `deployment.type: "shared-static"` on `github-pages-01` (or run `node scripts/load-balancer.js assign <templateDir> --apply`).

---

## Allowing Live Iframe Previews in the Showcase (Optional)

Our Showcase auto-detects your site's `X-Frame-Options` and `Content-Security-Policy` headers during CI (`deployment.embeddable`).
- If your site blocks framing (`X-Frame-Options: DENY` or `SAMEORIGIN`), your card gracefully shows a clean palette preview card and clicking it still opens your live site in a new tab.
- To enable live streaming inside our Showcase card preview, allow framing from `https://portfoliobuilders.pages.dev`:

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

---

## Automated Health Checks & Ownership Guarantee

- **Zero Credentials:** We never ask for your Vercel, Netlify, Cloudflare, or Firebase keys.
- **PR Verification:** CI checks schema compliance, role registration in `registry/roles.json`, HTTPS URL reachability (HTTP 200 HTML), and framing headers.
- **Weekly Link-Rot Guard:** A scheduled workflow checks all external URLs weekly. If a site fails 3 consecutive checks, `deployment.status` switches to `"broken"` so visitors see a clean `Code only` link to your source code instead of a dead page. Submitting a PR with an updated `liveUrl` restores live mode immediately.
- **Detailed Guide:** See [docs/contributing/template-submission.md](docs/contributing/template-submission.md).

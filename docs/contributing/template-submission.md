# Template Submission Guide & Contributor Contract

This guide specifies how to build, host, validate, and submit a portfolio template to **Portfolio Builder** under Core Shared Hosting, Track 1 (Merged Code + Personal Hosting), or Track 2 (Manifest-Only Self-Hosted).

---

## 1. Core Principles

- **Provider Independence:** Every template has a permanent unique `id`. Hosting details live only in `deployment`.
- **Zero Maintainer Credentials:** Contributors never need access to Portfolio Builder cloud accounts, and maintainers never ask for contributor cloud tokens.
- **Strict Isolation:** Core provider stagers (`scripts/stage-provider.js`) skip any entry marked `managedBy: "contributor"`, `type: "contributor-hosted"`, or `shard: "contributor-external"`.
- **Relative Asset Safety:** Templates deployed to our shared subpath shards (`shared-static`) must use relative paths (`./style.css`, `./assets/app.js`). Self-hosted root-domain templates (`contributor-hosted`) may use standard root-relative paths (`/assets/...`, `/_next/...`) because they run at the root of the contributor's domain.

---

## 2. Three Supported Submission Modes

### Mode A: Track 1 (Code in This Repo + Hosted on Contributor's Account)
Place your project at `templates/<rendering>/<stack>/<category>/<role>/<slug>/` with `template.json`:

```json
{
  "$schema": "https://portfoliobuilders.dev/schemas/template-v1.json",
  "id": "nordic-nextjs-studio",
  "name": "Nordic Next.js Studio Portfolio",
  "category": "creative",
  "role": "Architect",
  "roleSlug": "architect",
  "framework": "nextjs",
  "stack": "Next.js",
  "rendering": "ssr",
  "theme": "Minimalist Stone & Ink",
  "tags": ["community", "nextjs", "architect", "minimal"],
  "description": "Self-hosted Next.js portfolio for spatial and architecture practices.",
  "source": {
    "path": "templates/ssr/nextjs/creative/architect/nordic-nextjs-studio",
    "entry": "index.html"
  },
  "deployment": {
    "provider": "vercel",
    "type": "contributor-hosted",
    "shard": "contributor-external",
    "managedBy": "contributor",
    "status": "active",
    "embeddable": true,
    "liveUrl": "https://nordic-nextjs-studio.vercel.app"
  },
  "contributor": {
    "name": "Your Name or Studio",
    "github": "your-github-handle",
    "url": "https://your-brand.dev"
  }
}
```

Rules for Track 1:
- Do not commit `node_modules/` or `.env` files (`.env.example` is allowed).
- Keep total template size `<= 15 MB` and individual files `<= 5 MB`.
- `deployment.liveUrl` must be a public `https://` URL returning HTTP 200 HTML (no `http://`, localhost, raw IPs, or URL shorteners).

### Mode B: Track 2 (Manifest-Only in `registry/community/`)
Keep your source code in your own public open-source repo and add a single JSON file at `registry/community/<your-github-handle>/<slug>.json` (see `registry/community/_example.template.json`):

- Required fields: `id` (matches filename), `name`, `category`, `roleSlug` (registered in `registry/roles.json`), `framework`, `rendering`, `license` (OSI open-source such as `MIT` or `Apache-2.0`), `source.repository` (public GitHub, GitLab, or Codeberg HTTPS URL), `deployment` (`type: "contributor-hosted"`, `managedBy: "contributor"`, `shard: "contributor-external"`, HTTPS `liveUrl`, boolean `embeddable`), and `contributor` (`name`, `github`, optional `url`).

### Mode C: Core Shared Hosting (`shared-static`)
For lightweight pure static HTML/CSS/JS templates (`< 1 MB`) using relative paths only. Run:
```bash
node scripts/load-balancer.js assign templates/static/html/<category>/<role>/<slug> --apply
```

---

## 3. Fast Scaffolding with the CLI

Generate a valid Core, Track 1, or Track 2 manifest (with automatic live URL HTTP and iframe header probing for self-hosted tracks):

```bash
npm run submit:template
```

For Track 1 / Track 2 directly, `npm run community:init` remains supported as an alias.

Then verify everything locally on a `feature/*` branch created from `develop` before opening a Pull Request targeting `develop`:

```bash
npm run validate:all
npm run validate:community-urls
npm run test:all
```

---

## 4. Iframe Embeddability & Offline Recovery

- **Framing Headers (`embeddable`):** PR CI and our weekly health bot inspect `X-Frame-Options` and `Content-Security-Policy: frame-ancestors`. If your site blocks framing, `embeddable` is set to `false` so the Showcase shows a clean palette card instead of a browser framing error, while clicks still open your live site directly.
- **3-Strike Offline Guard:** `.github/workflows/health-check-community.yml` checks external URLs weekly. After 3 consecutive failures, `deployment.status` becomes `"broken"` (`Code only` in the Showcase). Your template is never deleted and automatically returns to `"active"` once your URL recovers.
- **Optional Maintainer Adoption (Track 1 Static Only):** If an author abandons a static Track 1 template whose source code is in this repo, maintainers can migrate it cleanly onto a core shard while keeping the original contributor credit:
  ```bash
  node scripts/load-balancer.js adopt templates/static/html/<cat>/<role>/<slug> --apply
  ```

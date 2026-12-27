# Multi-Provider Load Balancing & Isolated Deployment Architecture

Portfolio Builder distributes portfolio templates and UI components across five free hosting providers plus Cloudflare Workers edge compute so no single free-tier quota becomes a bottleneck.

## 1. Canonical Source Layout (Single Source of Truth)

Every portfolio template remains provider-independent inside the canonical 6-level layout:

```text
templates/<rendering>/<stack>/<category>/<role>/<slug>/
```

- `rendering`: `static`, `ssr`, or `edge`
- `stack`: `html`, `react`, `vue`, `nextjs`, `svelte`, `astro`
- `category`: 18 industries registered in `registry/roles.json`
- `role`: canonical role slug in `registry/roles.json`
- `slug`: unique template ID with `template.json`, `index.html` (or built `dist/` / `out/`), `README.md`, and `run.bat`

Hosting provider and shard assignment live strictly inside `template.json -> deployment`, governed by `deployments/load-balancer.json` and `deployments/shards.json`.

The UI components library (`Effects Shelf`, 5,965 live pieces) lives at `showcase/public/effects-shelf/` and deploys same-origin with the Cloudflare Pages Showcase until it exceeds the 15 MB standalone split threshold.

## 2. Weighted Stack-Affinity Load Balancer

`scripts/load-balancer.js` assigns templates using strict stack affinity plus First-Fit Decreasing bin packing across eligible shards (`saturationCeiling = 85%` of soft disk, file count, or template capacity):

| Provider & Shard | Tech Stack & Workload | Free-Tier Ceiling | Live Subpath URL Pattern | Isolated Deploy Target |
| --- | --- | --- | --- | --- |
| **GitHub Pages** (`github-pages-01`) | Lightweight static HTML/CSS/JS (`< 1 MB`) | 1 GB site / 100 GB mo | `sudiptasanki.github.io/PortfolioBuilder/<cat>/<role>/<slug>/index.html` | `.github/workflows/deploy-templates.yml` |
| **Cloudflare Pages** (`cloudflare-static-01`) | Heavy static (`>= 1 MB`), 3D WebGL, React SPAs, overflow components | Unlimited bandwidth / 20k files | `templates-01.portfoliobuilders.pages.dev/<cat>/<role>/<slug>/index.html` | `deploy/cloudflare-pages/` + `.github/workflows/deploy-shards.yml` |
| **Vercel** (`vercel-runtime-01`) | **Next.js ONLY** (static exports & App Router SSR) | 100 GB mo | `portfolio4builders.vercel.app/<cat>/<role>/<slug>/` | `deploy/vercel/` + `.github/workflows/deploy-shards.yml` |
| **Netlify** (`netlify-static-01`) | **Vue, Nuxt, Svelte & Vite SPAs** | 100 GB mo | `portfolio4builders.netlify.app/<cat>/<role>/<slug>/index.html` | `deploy/netlify/` + `.github/workflows/deploy-shards.yml` |
| **Firebase Hosting** (`firebase-static-01`) | Auth/Firestore dynamic apps & interactive JS tools | 10 GB storage / 10 GB mo | `portfolio4builders.web.app/<cat>/<role>/<slug>/index.html` | `firebase.json` + `.github/workflows/deploy-shards.yml` |
| **Cloudflare Workers** (`cloudflare-edge-01`) | Non-Next.js Edge SSR, APIs & cross-shard routing | 100k req/day | `portfoliobuilders.workers.dev/edge/<slug>` | `deploy/cloudflare-workers/` |

## 3. Isolated Per-Shard CI/CD (GitHub Actions Environments)

Each hosting shard stages **only** the templates assigned to it via `scripts/stage-provider.js <provider> <outDir> --shard <shardId>`, orchestrated from `.github/workflows/deploy-shards.yml` (see [SHARD-DEPLOY-PIPELINE.md](docs/architecture/SHARD-DEPLOY-PIPELINE.md) and [HOSTING-AND-SHARD-RULEBOOK.md](docs/architecture/HOSTING-AND-SHARD-RULEBOOK.md)):

- **Zero-identity shard roots:** Every template shard domain (`portfolio4builders.web.app`, `portfolio4builders.vercel.app`, `portfolio4builders.netlify.app`, `templates-01.portfoliobuilders.pages.dev`, `sudiptasanki.github.io/PortfolioBuilder`, `portfoliobuilders.workers.dev`) serves ONLY its deployed template subpaths and immediately redirects bare `/` and `/index.html` to `https://portfoliobuilders.pages.dev/` with zero links, zero directory lists, `robots.txt` (`Disallow: /`), and `X-Robots-Tag: noindex, nofollow`.

- **Diff-scoped dispatcher (`scripts/plan-shard-deploys.js`):** Every push to `main` maps changed files to the exact affected `shard` IDs in `deployments/shards.json`. Unrelated shards are never built or notified.
- **Per-account GitHub Environments:** Vercel (`vercel-runtime-01`), Netlify (`netlify-static-01`), Firebase Hosting (`firebase-static-01`), and Cloudflare Pages (`cloudflare-static-01`) each bind to a matching GitHub Environment storing generic provider secrets (`VERCEL_TOKEN`, `NETLIFY_AUTH_TOKEN`, `FIREBASE_SERVICE_ACCOUNT`, `CLOUDFLARE_API_TOKEN`, etc.). Missing environment secrets emit a warning and skip cleanly.
- **Provider Git hooks disabled:** Root `vercel.json` (`git.deploymentEnabled: false`) and `netlify.toml` (`ignore = "exit 0"`) stop direct provider auto-builds on unrelated pushes; GitHub Actions pre-stages and uploads directly via CLI/action.
- **GitHub Pages (`github-pages-01`):** Uses `.github/workflows/deploy-templates.yml` with OIDC (`scripts/generate-redirects.js _site`), publishing `provider === "github-pages"` templates plus internal and cross-provider redirect stubs from `deployments/redirects.json`.

## 4. Load Balancer CLI Commands

```bash
# Inspect live shard usage vs projected balanced distribution
npm run lb:report

# Preview full cross-provider rebalance plan (live + ready shards)
npm run lb:plan

# Assign a newly added template to its optimal shard
node scripts/load-balancer.js assign templates/static/html/<cat>/<role>/<slug> --apply

# Apply rebalancing once Cloudflare/Firebase shards are marked "live" in deployments/shards.json
node scripts/load-balancer.js rebalance --apply

# Refresh showcase/src/data/load-balancer-status.json for the /info dashboard
npm run lb:snapshot

# Preview which deployment shards would run for the latest commit
npm run deploy:plan -- --base HEAD~1 --head HEAD
```

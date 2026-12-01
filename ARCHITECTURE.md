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
| **Cloudflare Pages** (`cloudflare-static-01`) | Heavy static (`>= 1 MB`), 3D WebGL, React SPAs, overflow components | Unlimited bandwidth / 20k files | `templates-01.portfoliobuilders.pages.dev/<cat>/<role>/<slug>/index.html` | `deploy/cloudflare-pages/` + `.github/workflows/deploy-cloudflare-templates.yml` |
| **Vercel** (`vercel-runtime-01`) | **Next.js ONLY** (static exports & App Router SSR) | 100 GB mo | `portfolio4builders.vercel.app/<cat>/<role>/<slug>/` | `vercel.json` & `deploy/vercel/` |
| **Netlify** (`netlify-static-01`) | **Vue, Nuxt, Svelte & Vite SPAs** | 100 GB mo | `portfolio4builders.netlify.app/<cat>/<role>/<slug>/index.html` | `netlify.toml` & `deploy/netlify/` |
| **Firebase Hosting** (`firebase-static-01`) | Auth/Firestore dynamic apps & interactive JS tools | 10 GB storage / 10 GB mo | `portfolio4builders.web.app/<cat>/<role>/<slug>/index.html` | `firebase.json`, `deploy/firebase/`, `.github/workflows/deploy-firebase.yml` |
| **Cloudflare Workers** (`cloudflare-edge-01`) | Non-Next.js Edge SSR, APIs & cross-shard routing | 100k req/day | `portfoliobuilders.workers.dev/edge/<slug>` | `deploy/cloudflare-workers/` |

## 3. Isolated Per-Provider CI/CD (Zero Cross-Build Failures)

Each platform stages **only** the templates assigned to it via `scripts/stage-provider.js <provider> <outDir>`:

- **Vercel** runs `scripts/check-provider-changes.js vercel` in `ignoreCommand` (exits `0` to cleanly skip builds whenever non-Next.js files change) and stages only `provider === "vercel"` projects into `.vercel_out/` (or `deploy/vercel/public/` if Root Directory is set to `deploy/vercel`). `trailingSlash: true` ensures relative `./_next/...` assets resolve inside each subpath project cleanly.
- **Netlify** runs `scripts/check-provider-changes.js netlify` in `ignore` and stages only `provider === "netlify"` projects into `_netlify_out/`.
- **Firebase Hosting** deploys automatically via GitHub Actions (`.github/workflows/deploy-firebase.yml`) using `FIREBASE_SERVICE_ACCOUNT_PORTFOLIO4BUILDERS`, eliminating manual CLI deployments.
- **GitHub Pages** runs `scripts/generate-redirects.js _site` -> `scripts/stage-provider.js github-pages _site`, publishing only `provider === "github-pages"` templates plus all internal and cross-provider redirect stubs from `deployments/redirects.json`.
- **Cloudflare Pages** connects either via native Git integration (`node scripts/stage-provider.js cloudflare-pages _cf_out` -> `_cf_out`) or via `.github/workflows/deploy-cloudflare-templates.yml`.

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
```

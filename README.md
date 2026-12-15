# Portfolio Builder

Open-source collection of **917 deployed portfolio templates** across **18 industries**, **7,357 copyable CSS & JavaScript UI components**, **8 standalone component packs (184 modules)**, **Shape Forge SVG Studio**, and **6 standalone frontend dev tools** hosted via a weighted multi-provider load balancer.

- **Showcase (Templates + Film-Roll Gallery):** [portfoliobuilders.pages.dev](https://portfoliobuilders.pages.dev)
- **Components Workbench (Effects Shelf + Motion Encyclopedia + 8 Packs):** [portfoliobuilders.pages.dev/components/](https://portfoliobuilders.pages.dev/components/)
- **Interactive Tools (Shape Forge SVG Studio + 6 Dev Tools):** [portfoliobuilders.pages.dev/tools/](https://portfoliobuilders.pages.dev/tools/)
- **Architecture & Load Balancer Telemetry:** [portfoliobuilders.pages.dev/info/](https://portfoliobuilders.pages.dev/info/)
- **Production Benchmark & Performance Guide:** [docs/architecture/PRODUCTION-BENCHMARK.md](docs/architecture/PRODUCTION-BENCHMARK.md)

---

## Repository Structure

```text
PortfolioBuilder/
├── templates/                      # Canonical 6-level source tree (917 templates)
│   └── <rendering>/                # static | ssr | edge
│       └── <stack>/                # html | react | vue | nextjs
│           └── <category>/         # 18 canonical industries (registry/roles.json)
│               └── <role>/         # Registered profession role slug
│                   └── <slug>/     # index.html (+ dist/ or out/), template.json, README.md, run.bat
├── showcase/                       # Next.js 16 static export showcase (/, /components/, /tools/, /info/)
│   └── public/
│       ├── effects-shelf/          # 7,357 live components, 40-effect Motion Encyclopedia, 204 palettes, 232 symbols
│       ├── component-packs/        # 8 standalone packs (6 multi-stack packs + 2 ES-module packs, 184 modules)
│       ├── svg-studio/             # Shape Forge parametric SVG studio (32 engines, 8 families)
│       └── dev-tools/              # 6 self-contained tools (Shaders, Fluid Type, Spring, Bento, Foley, ARIA)
├── deploy/                         # Isolated per-provider deploy targets
│   ├── vercel/                     # Next.js ONLY (portfolio4builders.vercel.app/<cat>/<role>/<slug>/)
│   ├── netlify/                    # Vue, Nuxt, Svelte & Vite SPAs (portfolio4builders.netlify.app)
│   ├── firebase/                   # Firebase Hosting pool via GitHub Actions CI/CD
│   ├── cloudflare-pages/           # Unlimited-bandwidth edge pool for >= 1 MB & 3D WebGL templates
│   └── cloudflare-workers/         # Edge SSR & shard router (portfoliobuilders.workers.dev)
├── deployments/                    # load-balancer.json, shards.json, redirects.json, community-health.json
├── registry/
│   ├── roles.json                  # Canonical 18 categories & profession role taxonomy
│   └── community/                  # Track 2 manifest-only self-hosted community submissions
└── scripts/                        # Validator, catalog compiler, load balancer, provider stagers
```

---

## Quick Commands

```bash
# Validate all 834 templates, community manifests, role registry, and asset safety
npm run validate

# Run architecture & multi-provider resolution tests
npm run test:phase3

# Inspect multi-provider load distribution & projected rebalance plan
npm run lb:report
npm run lb:plan

# Compile templates.json and build the Showcase (/, /components/, /info/)
npm run build

# Stage an isolated provider output directory locally
npm run stage:vercel
npm run stage:netlify
npm run stage:cloudflare
npm run stage:firebase
npm run stage:github

# Scaffold a Track 1 or Track 2 contributor-hosted portfolio submission
npm run community:init
```

---

## Contributing

Developers can contribute either lightweight static templates on shared hosting, or keep hosting on their own Vercel/Netlify/Cloudflare/custom account using **Track 1** (merged source code + external `liveUrl`) or **Track 2** (`registry/community/` manifest). See [CONTRIBUTING.md](CONTRIBUTING.md) and [docs/contributing/template-submission.md](docs/contributing/template-submission.md).

<!-- autobot:start -->
<!-- s:2013e51a t:2026-12-15T10:17:48.594Z a:improved performance b:4413 -->
<!-- autobot:end -->

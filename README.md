# Portfolio Builder

Open-source collection of **1,050 deployed portfolio templates** across **18 industries**, **7,357 copyable CSS & JavaScript UI components**, **20 standalone component packs (464 modules)**, **Shape Forge SVG Studio**, and **8 standalone frontend dev tools** hosted via a weighted multi-provider load balancer.

- **Showcase (Templates + Film-Roll Gallery):** [portfoliobuilders.pages.dev](https://portfoliobuilders.pages.dev)
- **Components Workbench (Effects Shelf + Motion Encyclopedia + 20 Packs):** [portfoliobuilders.pages.dev/components/](https://portfoliobuilders.pages.dev/components/)
- **Interactive Tools (Shape Forge SVG Studio + 8 Dev Tools):** [portfoliobuilders.pages.dev/tools/](https://portfoliobuilders.pages.dev/tools/)
- **Architecture & Load Balancer Telemetry:** [portfoliobuilders.pages.dev/info/](https://portfoliobuilders.pages.dev/info/)
- **Admin & Review Console (RBAC):** [portfoliobuilders.pages.dev/admin/](https://portfoliobuilders.pages.dev/admin/)
- **Git Workflow & Release Policy:** [docs/architecture/GIT-WORKFLOW-AND-RELEASES.md](docs/architecture/GIT-WORKFLOW-AND-RELEASES.md)
- **Production Benchmark & Performance Guide:** [docs/architecture/PRODUCTION-BENCHMARK.md](docs/architecture/PRODUCTION-BENCHMARK.md)

---

## Repository Structure

```text
PortfolioBuilder/
├── templates/                      # Canonical 6-level source tree (1,050 templates)
│   └── <rendering>/                # static | ssr | edge
│       └── <stack>/                # html | react | vue | nextjs | svelte
│           └── <category>/         # 18 canonical industries (registry/roles.json)
│               └── <role>/         # Registered profession role slug
│                   └── <slug>/     # index.html (+ dist/ or out/), template.json, README.md, run.bat
├── showcase/                       # Next.js 16 static export showcase (/, /components/, /tools/, /info/, /admin/)
│   └── public/
│       ├── effects-shelf/          # 7,357 live components, 40-effect Motion Encyclopedia, 204 palettes, 232 symbols
│       ├── component-packs/        # 20 auto-discovered packs (464 modules)
│       ├── svg-studio/             # Shape Forge parametric SVG studio (tool.json, 32 engines)
│       └── dev-tools/              # 8 auto-discovered tools (tool.json)
├── deploy/                         # Isolated per-provider deploy targets
│   ├── vercel/                     # Next.js ONLY (portfolio4builders.vercel.app/<cat>/<role>/<slug>/)
│   ├── netlify/                    # Vue, Nuxt, Svelte & Vite SPAs (portfolio4builders.netlify.app)
│   ├── firebase/                   # Firebase Hosting pool via GitHub Actions CI/CD
│   ├── cloudflare-pages/           # Unlimited-bandwidth edge pool for >= 1 MB & 3D WebGL templates
│   └── cloudflare-workers/         # Edge SSR & shard router (portfoliobuilders.workers.dev)
├── deployments/                    # load-balancer.json, shards.json, redirects.json, community-health.json
├── registry/
│   ├── manifest.json               # Centralized single-source-of-truth registry (templates, packs, tools)
│   ├── roles.json                  # Canonical 18 categories & profession role taxonomy
│   ├── featured.json               # Film-roll hero reel IDs
│   ├── timestamps.json             # Auto-tracked registration dates for "Recently added" sorting
│   ├── ai-router.config.json       # Omni-Router + adaptive free-tier LLM fallback configuration
│   └── community/                  # Track 2 manifest-only self-hosted community submissions
├── scripts/                        # Registry builder, validators, hybrid duplicate engine, submit CLI, stagers
└── tests/                          # Unit & integration tests (node:test)
```

---

## Quick Commands

```bash
# Run full validation (templates, components, registry drift, changed-item duplicate check)
npm run validate:all

# Rebuild centralized registry manifests (auto-discovers new templates, packs, and tools)
npm run registry:build
npm run registry:check

# Run hybrid deterministic + AI duplicate detection
npm run dedup:check
npm run dedup:check:all

# Run unit tests (registry, similarity, adaptive LLM router) & architecture shard tests
npm run test:all

# Scaffold a new portfolio template, component pack, or browser tool
npm run submit:template
npm run submit:component

# Inspect multi-provider load distribution & projected rebalance plan
npm run lb:report
npm run lb:plan

# Compile registry and build the Showcase (/, /components/, /tools/, /info/, /admin/)
npm run build
```

---

## Contributing

All standard pull requests target the `develop` branch (`feature/* -> develop -> release/* -> main`). Contributors can submit lightweight static templates on shared hosting, self-hosted templates via **Track 1** or **Track 2**, or standalone component packs and tools with `npm run submit:component`. See [CONTRIBUTING.md](CONTRIBUTING.md), [docs/contributing/component-submission.md](docs/contributing/component-submission.md), and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

<!-- autobot:start -->
<!-- s:f5b1ecd1 t:2026-12-29T13:04:12.720Z a:performance profiling b:9305 -->
<!-- autobot:end -->

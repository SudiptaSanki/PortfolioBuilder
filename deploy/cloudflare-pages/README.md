# Cloudflare Pages Static Pool (`cloudflare-static-01`)

Unlimited-bandwidth edge pool for **heavy >= 1 MB static portfolios, 3D WebGL / Three.js templates, React SPAs, and overflow component packs**.

## Live URL Pattern

`https://templates-01.portfoliobuilders.pages.dev/<category>/<role>/<slug>/index.html`

## GitHub Actions Shard Deploy Setup (Recommended)

Deploys run through `.github/workflows/deploy-shards.yml` only when files affecting `cloudflare-static-01` change:

1. Create a GitHub Environment matching `deploy.environment` in `deployments/shards.json` (default: `cloudflare-static-01`).
2. Add three secrets to that Environment:
   - `CLOUDFLARE_API_TOKEN`
   - `CLOUDFLARE_ACCOUNT_ID`
   - `CLOUDFLARE_PROJECT_NAME` (for example `templates-01`)

GitHub Actions stages `_cf_out` via `node scripts/stage-provider.js cloudflare-pages _cf_out --shard cloudflare-static-01` and deploys with Wrangler.

See [SHARD-DEPLOY-PIPELINE.md](../../docs/architecture/SHARD-DEPLOY-PIPELINE.md) for adding additional Cloudflare Pages shard accounts.

## Activating Automatic Load Rebalancing

Once the Cloudflare Pages project is connected and live:

1. Change `cloudflare-static-01.activationState` from `"ready"` to `"live"` in `deployments/shards.json`.
2. Run `node scripts/load-balancer.js rebalance --apply` to move heavy >= 1 MB and 3D WebGL templates onto Cloudflare Pages while automatically writing GitHub Pages redirect stubs for every moved URL.

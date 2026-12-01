# Cloudflare Pages Static Pool (`cloudflare-static-01`)

Unlimited-bandwidth edge pool for **heavy >= 1 MB static portfolios, 3D WebGL / Three.js templates, React SPAs, and overflow component packs**.

## Live URL Pattern
`https://templates-01.portfoliobuilders.pages.dev/<category>/<role>/<slug>/index.html`

## Option A: Direct Cloudflare Pages Git Integration (Recommended)
1. In Cloudflare Dashboard -> Workers & Pages -> Create -> Pages -> Connect to Git -> select `SudiptaSanki/PortfolioBuilder`.
2. Project name: `templates-01` (or `portfoliobuilders-templates-01`, matching `baseUrl` in `deployments/shards.json`).
3. **Build command:** `node scripts/stage-provider.js cloudflare-pages _cf_out`
4. **Build output directory:** `_cf_out`
5. **Root directory:** `/`

## Option B: GitHub Actions Deploy
Add `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` to GitHub Repository Secrets. `.github/workflows/deploy-cloudflare-templates.yml` will stage `_cf_out` and deploy automatically on push.

## Activating Automatic Load Rebalancing
Once the Cloudflare Pages project is connected and live:
1. Change `cloudflare-static-01.activationState` from `"ready"` to `"live"` in `deployments/shards.json`.
2. Run `node scripts/load-balancer.js rebalance --apply` to move heavy >= 1 MB and 3D WebGL templates onto Cloudflare Pages while automatically writing GitHub Pages redirect stubs for every moved URL.

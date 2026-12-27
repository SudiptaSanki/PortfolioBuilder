# Vercel Deploy Target (`vercel-runtime-01`)

This target isolates Vercel **exclusively to Next.js templates** (`templates/static/nextjs/**` and `templates/ssr/nextjs/**`).

## How Deploys Work Now

Git auto-deployments are disabled (`"git": { "deploymentEnabled": false }` in `vercel.json`). Deploys run from `.github/workflows/deploy-shards.yml` only when a Next.js template or Vercel shard configuration changes (or via manual workflow dispatch).

GitHub Actions stages only `vercel-runtime-01` templates into `_vercel_deploy/public/`, copies `deploy/vercel/prebuilt.vercel.json` to `_vercel_deploy/vercel.json`, and deploys prebuilt output via the Vercel CLI.

## Required Setup

1. Create a GitHub Environment named `vercel-runtime-01` (or match the shard's `deploy.environment` in `deployments/shards.json`).
2. Add three secrets to that Environment:
   - `VERCEL_TOKEN`
   - `VERCEL_ORG_ID`
   - `VERCEL_PROJECT_ID`
3. In Vercel Dashboard (**Project -> Settings -> Build and Deployment**), clear **Root Directory** (leave blank) and clear any manual **Framework Preset / Build Command / Output Directory** overrides. Optionally disconnect Git under **Settings -> Git** so Vercel does not post commit statuses on unrelated pushes.

See [SHARD-DEPLOY-PIPELINE.md](../../docs/architecture/SHARD-DEPLOY-PIPELINE.md) for adding additional Vercel accounts.

## Live URL Pattern

- Root `/` and `/index.html`: permanent HTTP 308 redirect to `https://portfoliobuilders.pages.dev/` (no standalone shard page; see `docs/architecture/HOSTING-AND-SHARD-RULEBOOK.md`).
- Individual Next.js projects: `https://portfolio4builders.vercel.app/<category>/<role>/<slug>/`
- Example: `https://portfolio4builders.vercel.app/business/nextjs-developer/next-corporate/`

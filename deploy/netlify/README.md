# Netlify Deploy Target (`netlify-static-01`)

Dedicated isolated target for **Vue, Nuxt, Svelte, React, and Vite SPA** templates.

## How Deploys Work Now

Direct Netlify Git auto-builds are disabled (`ignore = "exit 0"` in `netlify.toml`) so unrelated pushes do not consume build minutes or trigger failed build notifications. Deploys run through `.github/workflows/deploy-shards.yml` only when templates assigned to `netlify-static-01` or Netlify config files change.

GitHub Actions stages only `netlify-static-01` templates with `node scripts/stage-provider.js netlify _netlify_out --shard netlify-static-01` and uploads pre-staged files via `netlify-cli deploy --dir _netlify_out --prod --no-build`.

## Required Setup

1. Create a GitHub Environment named `netlify-static-01` (or match the shard's `deploy.environment` in `deployments/shards.json`).
2. Add two secrets to that Environment:
   - `NETLIFY_AUTH_TOKEN`
   - `NETLIFY_SITE_ID`
3. In Netlify (**Site configuration -> Build & deploy -> Continuous deployment**), choose **Stop builds** (or unlink the repository) so all production deploys come exclusively from GitHub Actions.

See [SHARD-DEPLOY-PIPELINE.md](../../docs/architecture/SHARD-DEPLOY-PIPELINE.md) for adding additional Netlify accounts.

## Live URL Pattern

`https://portfolio4builders.netlify.app/<category>/<role>/<slug>/index.html`

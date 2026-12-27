# Shard Deploy Pipeline

Template hosting shards for Vercel, Netlify, Firebase Hosting, and Cloudflare Pages deploy through one workflow: `.github/workflows/deploy-shards.yml`.

> **Mandatory Rulebook:** Every template shard MUST redirect `/` and `/index.html` immediately to `https://portfoliobuilders.pages.dev/` with zero directory UI, zero links, `robots.txt` (`Disallow: /`), and `X-Robots-Tag: noindex, nofollow`. See [HOSTING-AND-SHARD-RULEBOOK.md](./HOSTING-AND-SHARD-RULEBOOK.md).

## How a Push Picks Shards

When commits land on `main` touching template files or deploy configuration, the `plan` job runs `scripts/plan-shard-deploys.js` against the push diff (`before..HEAD`):

1. A changed template under `templates/<rendering>/<stack>/<category>/<role>/<slug>/` reads `deployment.shard` from the working tree and the base commit, so adding, editing, moving, or deleting a template only triggers the affected shard(s).
2. Provider configuration changes (`vercel.json` or `deploy/vercel/`, `netlify.toml` or `deploy/netlify/`, `firebase.json` or `deploy/firebase/`, `deploy/cloudflare-pages/`) trigger only active shards for that provider.
3. Shared planner or registry changes (`deployments/shards.json`, `scripts/stage-provider.js`, `scripts/plan-shard-deploys.js`, `.github/workflows/deploy-shards.yml`) plan all active GitHub-Actions-managed shards.
4. Docs, showcase UI, and unrelated files do not trigger shard deploys.

Each planned shard runs in its own matrix job bound to its named GitHub Environment. If an Environment does not have its secrets configured yet, the job emits a warning annotation and skips deployment without failing the run.

## Generic Environment Secret Names

Every Environment uses the exact same secret names for its provider, so scaling to additional accounts requires zero workflow edits:

| Provider | Required Secrets in GitHub Environment |
| --- | --- |
| `vercel` | `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` |
| `netlify` | `NETLIFY_AUTH_TOKEN`, `NETLIFY_SITE_ID` |
| `firebase` | `FIREBASE_SERVICE_ACCOUNT`, `FIREBASE_PROJECT_ID` |
| `cloudflare-pages` | `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_PROJECT_NAME` |

## Add a New Account

Example: adding a second Firebase Hosting account as `firebase-static-02`.

1. Add the shard object to the `shards` array in `deployments/shards.json`:

```json
{
  "id": "firebase-static-02",
  "name": "Firebase Hosting Pool 02",
  "provider": "firebase",
  "type": "shared-static",
  "baseUrl": "https://portfolio4builders-02.web.app",
  "capacity": 120,
  "currentTemplates": 0,
  "softMaxMB": 400,
  "hardMaxMB": 10000,
  "softMaxFiles": 4000,
  "monthlyBandwidthGB": 10,
  "weight": 0.15,
  "activationState": "ready",
  "status": "active",
  "tier": "free",
  "supportedRendering": ["static"],
  "supportedStacks": ["html", "react", "vue"],
  "deployDir": "deploy/firebase",
  "deployWorkflow": ".github/workflows/deploy-shards.yml",
  "deploy": {
    "method": "github-actions",
    "environment": "firebase-static-02"
  },
  "description": "Secondary Firebase Hosting shard."
}
```

2. Open GitHub **Settings -> Environments -> New environment** and name it `firebase-static-02`.
3. Add the generic provider secrets inside that Environment (`FIREBASE_SERVICE_ACCOUNT` JSON key and `FIREBASE_PROJECT_ID`).
4. Optionally enable **Required reviewers** (assign the account owner) and restrict **Deployment branches and tags** to `main`.
5. Assign templates to `"shard": "firebase-static-02"` and run `npm run registry:build` to register the updated manifest.

## Manual Deploy

Open **Actions -> Deploy Template Shards -> Run workflow** and pass:

- `all` to deploy every active GitHub-Actions-managed shard, or
- a single shard id from `deployments/shards.json` (for example `vercel-runtime-01`).

## Contributor Fork Mode

Contributors who want CI deploys on their own hosting accounts have two paths without sharing credentials with the upstream repository:

1. **Fork deployments:** Fork the repository, create matching GitHub Environments (`vercel-runtime-01`, `netlify-static-01`, `firebase-static-01`, `cloudflare-static-01`, or your own shard Environment) in your fork with your own provider tokens, and run `Deploy Template Shards` manually or from your fork's `main`.
2. **Zero-secret external hosting:** Host on your own account directly and register the template with `"shard": "contributor-external"` and `"managedBy": "contributor"` so upstream shards skip it.

## One-Time Provider Dashboard Setup

1. **GitHub Settings -> Environments:** Create `vercel-runtime-01`, `netlify-static-01`, `firebase-static-01`, and `cloudflare-static-01` with the generic secrets listed above, and optionally restrict each to `main`.
2. **Vercel Project Settings:** Clear **Root Directory** (leave blank) and clear manual **Framework / Build Command / Output Directory** overrides so the prebuilt CLI upload applies cleanly. Optionally go to **Settings -> Git -> Disconnect** to stop commit status noise completely.
3. **Netlify Site Configuration:** Open **Build & deploy -> Continuous deployment -> Stop builds** (or unlink the repository) so Netlify only receives pre-staged CLI deploys from GitHub Actions.
4. **Firebase Secret Migration:** Copy the existing `FIREBASE_SERVICE_ACCOUNT_PORTFOLIO4BUILDERS` JSON key into the `firebase-static-01` Environment as `FIREBASE_SERVICE_ACCOUNT`, add `FIREBASE_PROJECT_ID` (`portfolio4builders`), and delete the old repository-level secret.

## Local Dry-Run Commands

```bash
# Inspect which shards a commit range would trigger
node scripts/plan-shard-deploys.js --base origin/main~1 --head HEAD

# Preview staged output for one shard without modifying disk
node scripts/stage-provider.js vercel _tmp --shard vercel-runtime-01 --dry-run
```

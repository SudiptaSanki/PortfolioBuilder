# Vercel Deploy Target (`vercel-runtime-01`)

This isolated folder scopes the Vercel account **exclusively to Next.js templates** (`templates/static/nextjs/**` and `templates/ssr/nextjs/**`).

## Live URL Pattern
`https://portfolio4builders.vercel.app/<category>/<role>/<slug>/`

## Vercel Dashboard Settings (One-Time)
- **Framework Preset:** `Other` (controlled by `vercel.json`)
- **Root Directory:** `deploy/vercel` (or leave as repository root; both root `vercel.json` and `deploy/vercel/vercel.json` stage identical output)
- **Include source files outside of the Root Directory in the Build Step:** **Enabled** (required if Root Directory is set to `deploy/vercel` so it can read `../../templates/static/nextjs/` and `../../scripts/stage-provider.js`)

## Why Vercel Will Never Fail on Unrelated Commits
`ignoreCommand` runs `scripts/check-provider-changes.js vercel`. Whenever commits touch only HTML, Vue, React, Components, or Showcase files, Vercel receives exit code `0` and cleanly **skips** the deployment instead of failing.

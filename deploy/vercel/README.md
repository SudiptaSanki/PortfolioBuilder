# Vercel Deploy Target (`vercel-runtime-01`)

This folder isolates Vercel **exclusively to Next.js templates** (`templates/static/nextjs/**` and `templates/ssr/nextjs/**`).

## Why Vercel Previously Failed
Your Vercel Project Settings still pointed to the legacy pre-migration folder:
`templates/nextjs/vercel/business/nextjs-developer/next-corporate` (which no longer exists).

## Required One-Time Fix in Vercel Project Settings
Go to **Vercel Dashboard -> `PortfolioBuilder` -> Settings -> Build and Deployment -> Root Directory**:
1. Change **Root Directory** from `templates/nextjs/vercel/business/nextjs-developer/next-corporate` to:
   - `deploy/vercel` *(recommended isolated folder)* — keep **"Include source files outside of the Root Directory in the Build Step"** enabled, **OR**
   - *(leave completely blank / empty `.`)* — uses the root `vercel.json` directly with zero extra toggles.
2. Clear any manual **Framework Preset / Build Command / Output Directory overrides** in Vercel UI so `vercel.json` controls them (`"framework": null`, `stage-provider.js`, `check-provider-changes.js`).
3. Click **Save**, then trigger **Redeploy**.

## Live URL Pattern
Every core Next.js template is staged cleanly under its subpath:
- Root shard index: `https://portfolio4builders.vercel.app/`
- Individual Next.js projects: `https://portfolio4builders.vercel.app/<category>/<role>/<slug>/`
- Example: `https://portfolio4builders.vercel.app/business/nextjs-developer/next-corporate/`

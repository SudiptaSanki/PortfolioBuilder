# Cloudflare Workers Edge SSR Pool (`cloudflare-edge-01`)

Dedicated Cloudflare Workers runtime (`https://portfoliobuilders.workers.dev`) reserved for:
- Non-Next.js Server-Side Rendering (SSR) and dynamic Edge routes (`templates/edge/**` and non-Next.js `templates/ssr/**`)
- Cross-shard `/health` telemetry and edge redirect endpoints

## Local Dev & Deploy
```bash
cd deploy/cloudflare-workers
npx wrangler dev
npx wrangler deploy
```

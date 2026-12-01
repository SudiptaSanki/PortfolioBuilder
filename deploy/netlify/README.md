# Netlify Deploy Target (`netlify-static-01`)

Dedicated isolated target for **Vue, Nuxt, Svelte, and Vite SPA** templates.

## Live URL Pattern
`https://portfolio4builders.netlify.app/<category>/<role>/<slug>/index.html`

## Build Configuration
Configured automatically via root `netlify.toml`:
- **Build command:** `node scripts/stage-provider.js netlify _netlify_out`
- **Publish directory:** `_netlify_out`
- **Ignore builds:** `node scripts/check-provider-changes.js netlify` (skips builds whenever non-Netlify templates change)

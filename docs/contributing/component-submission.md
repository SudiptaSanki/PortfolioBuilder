# Component Pack & Browser Tool Submission Guide

Portfolio Builder automatically discovers standalone component packs and standalone browser tools at registry build time. You do not need to edit React pages, navigation counters, or hardcoded arrays.

## Supported Component Types

1. **Standalone Component Pack (`showcase/public/component-packs/<slug>/`)**
   - Multi-stack packs (`kind: "multi-stack"`): reusable UI modules exported across HTML/CSS/JS, React, Vue, Tailwind, or other frameworks with a `pack.json` manifest and an `index.html` interactive gallery.
   - ES module packs (`kind: "es-modules"`): lightweight zero-dependency browser ES modules with a `pack.json` manifest and `index.html` demo runner.
2. **Standalone Browser Tool (`showcase/public/dev-tools/<slug>/`)**
   - Zero-backend frontend utility (such as a CSS generator, animation studio, or token inspector) with a `tool.json` manifest and `index.html`.

## Directory & Manifest Structure

### Component Pack (`pack.json`)

```json
{
  "id": "my-component-pack",
  "name": "My Component Pack",
  "badge": "12 Modules · Multi-Stack",
  "kind": "multi-stack",
  "tagline": "Short subtitle describing the pack.",
  "detail": "One-sentence summary shown on the Components page.",
  "entry": "index.html",
  "moduleCount": 12,
  "stacks": ["HTML/CSS/JS", "React", "Vue"],
  "tags": ["layout", "motion", "cards"],
  "order": 90,
  "registeredAt": "2026-12-13",
  "contributor": {
    "name": "Your Name",
    "github": "your-handle"
  }
}
```

### Browser Tool (`tool.json`)

```json
{
  "id": "my-dev-tool",
  "name": "My Dev Tool",
  "tag": "CSS Layout",
  "badge": "Zero-build · Browser",
  "description": "One-sentence explanation of what the tool generates or inspects.",
  "entry": "index.html",
  "order": 80,
  "registeredAt": "2026-12-13",
  "contributor": {
    "name": "Your Name",
    "github": "your-handle"
  }
}
```

## Quick Start With the Submission CLI

1. Branch from `develop`:
   ```bash
   git checkout develop
   git pull origin develop
   git checkout -b feature/component-my-pack
   ```

2. Scaffold a new component pack or tool:
   ```bash
   npm run submit:component
   ```
   Or pass flags non-interactively:
   ```bash
   node scripts/submit.js component --kind pack --id my-pack --name "My Pack" --module-count 8 --handle your-handle
   ```

3. Build your interactive `index.html` and modules inside the scaffolded folder. Keep all internal links strictly relative (`./style.css`, `./app.js`).

4. Validate, regenerate the centralized registry, and run duplicate checks:
   ```bash
   npm run validate:components
   npm run registry:build
   npm run dedup:check
   npm run validate:all
   ```

5. Open a Pull Request targeting `develop`. Once merged and promoted to `main`, your pack or tool appears automatically on `/components/` or `/tools/`, with counters in the site header and metadata updated dynamically.

## Rules & Size Budgets

- No external CDN trackers, hidden crypto miners, or secret API keys.
- No `node_modules/` directories committed inside `showcase/public/`.
- Keep single files under 5 MB.
- `pack.json` and `tool.json` must declare a valid relative `entry` file that exists on disk.
- Duplicate packs that mirror an existing pack's DOM and CSS structure without meaningful functional changes will be flagged by CI for maintainer review.

# Community Self-Hosted Manifests (Track 2)

Developers who host their portfolio live on their own account **and** maintain the source code in their own public open-source GitHub, GitLab, or Codeberg repository can join the Portfolio Builder Showcase with a single JSON manifest.

## Path Format
`registry/community/<your-github-handle>/<template-slug>.json`

## Quick Start
Run the interactive generator from the repository root:
```bash
npm run community:init
```

Or copy `_example.template.json`, rename it to `<your-github-handle>/<template-slug>.json`, fill in your metadata, and run:
```bash
npm run validate
npm run catalog:generate
```

Files starting with `_` (such as `_example.template.json`) are ignored by the catalog compiler.

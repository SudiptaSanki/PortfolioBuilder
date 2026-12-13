## Summary
<!-- Briefly describe what this PR adds or changes. -->

## Target Branch
- [ ] Targeting `develop` (standard features, templates, components, and fixes)
- [ ] Targeting `main` (`release/*` or `hotfix/*` maintained PR only)

## PR Type
- [ ] New Core Template (`templates/<rendering>/<stack>/<category>/<role>/<slug>/`)
- [ ] Community Self-Hosted Manifest (`registry/community/<github-username>/<slug>.json`)
- [ ] New Component Pack or Browser Tool (`showcase/public/component-packs/` or `showcase/public/dev-tools/`)
- [ ] Showcase UI / Search / Admin Dashboard
- [ ] Infrastructure / Registry / CI / Scripts
- [ ] Documentation

## Pre-Merge Checklist
- [ ] `npm run validate:all` passes (templates, components, registry drift check, duplicate check)
- [ ] `npm run test:all` passes (unit tests + architecture tests)
- [ ] `npm --prefix showcase run lint` and `npm run showcase:build` compile cleanly
- [ ] Role slug is registered in `registry/roles.json` under its canonical category (for templates)
- [ ] Neutral **Type + Role** naming used (no third-party brands or real person names)
- [ ] Strictly relative asset paths (`./...`), zero broken `../../` or root-relative `/...` links
- [ ] Within size budget (standard HTML <= 1.5 MB; 3D/WebGL <= 10 MB; no single file > 5 MB)
- [ ] Duplicate/similarity report reviewed (no unapproved exact duplicate)
- [ ] Live preview URL returns HTTP 200 and permits iframe embedding (if contributor-hosted)

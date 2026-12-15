# Git Branching Strategy, Releases & Protection Policy

This document defines the production Git workflow for Portfolio Builder so `main` stays deployable at all times while contributors and maintainers ship new templates, components, and features independently.

## Branch Structure

| Branch | Role | Direct Push | Deploy Target |
| --- | --- | :---: | --- |
| `main` | Production release branch | Blocked | Cloudflare Pages production (`portfoliobuilders.pages.dev`) + GitHub Pages / Vercel / Netlify / Firebase shards |
| `develop` | Integration and staging branch | Blocked (PR only) | Cloudflare Pages staging preview (`staging.portfoliobuilders.pages.dev`) |
| `feature/*` | New templates, component packs, tools, and UI/script features | Allowed (contributor/fork) | PR CI checks + optional preview |
| `fix/*` | Non-critical bug fixes | Allowed | PR CI checks -> `develop` |
| `release/*` | Release candidate stabilization and final changelog/registry checks | Allowed (maintainers) | PR CI checks -> `main` and back-merge to `develop` |
| `hotfix/*` | Urgent production-only fixes branched from `main` | Allowed (maintainers) | PR CI checks -> `main` and back-merge to `develop` |

## Standard Contribution Lifecycle

1. Sync local `develop` and branch from it:
   ```bash
   git checkout develop
   git pull origin develop
   git checkout -b feature/<short-topic>
   ```
2. Add your template (`npm run submit:template`) or component/tool (`npm run submit:component`), or make your code changes.
3. Run the full local validation suite:
   ```bash
   npm run validate:all
   npm run test:all
   ```
4. Push your feature branch and open a Pull Request targeting `develop`.
5. GitHub Actions automatically runs the reusable CI pipeline:
   - Template schema, canonical 6-level layout, and size budget validation (`validate-templates.js`)
   - Component pack and tool manifest validation (`validate-components.js`)
   - Centralized registry drift verification (`registry:check`)
   - Automated unit, registry, similarity, and shard architecture tests (`test:all`)
   - ESLint (`showcase` lint), TypeScript typecheck (`tsc --noEmit`), and Next.js static export build
   - Contributor live URL and framing header check (`validate-urls.js --changed`)
   - Hybrid Layer 1 deterministic + Layer 2 AI similarity check (`check-duplicates.js --changed --fail-on-exact`)
   - Security audit (`npm audit --audit-level=critical`)
6. After required checks pass and a maintainer approves, merge into `develop` (squash merge recommended for `feature/*` and `fix/*`).

## Preparing a Production Release

1. Branch from a green `develop`:
   ```bash
   git checkout develop
   git pull origin develop
   git checkout -b release/v2.2.0
   ```
2. Run a final registry rebuild and full verification:
   ```bash
   npm run registry:build
   npm run validate:all
   npm run test:all
   npm run build
   ```
3. Open a Pull Request from `release/v2.2.0` into `main` using a standard merge commit (preserve release history).
4. After CI passes and a maintainer approves, merge into `main`. Production deploy workflows run automatically.
5. Tag the release on `main` and back-merge `main` into `develop` if any release-only adjustments were made.

## Emergency Hotfix Procedure

1. Branch from `main`:
   ```bash
   git checkout main
   git pull origin main
   git checkout -b hotfix/<issue-slug>
   ```
2. Apply the minimal fix, run `npm run validate:all` and `npm run test:all`, and open a PR targeting `main`.
3. After approval and production verification, merge `main` back into `develop` so the fix is never lost on the next release.

## Branch Protection Setup (GitHub Ruleset)

A ready-to-import GitHub Ruleset configuration is stored at [docs/architecture/branch-protection-ruleset.json](./branch-protection-ruleset.json).

### Important Pre-Flight Step: External `README.md` Autobot

Repository audit found an external bot committing directly to `main` inside the `<!-- autobot:start -->` block of `README.md`. Before activating the `main` branch protection ruleset:

1. Either pause or uninstall that external GitHub App / workflow, or retarget it to open pull requests against `develop`.
2. Leave the `<!-- autobot:start -->` and `<!-- autobot:end -->` markers intact if you plan to retarget it later.

### Enabling Protection in GitHub

1. Open **Settings -> Rules -> Rulesets -> Import a ruleset** in GitHub (`SudiptaSanki/PortfolioBuilder`).
2. Import [branch-protection-ruleset.json](./branch-protection-ruleset.json) for `main` (and optionally duplicate for `develop` with 0 or 1 required reviewers depending on team size).
3. Verify the required status check name matches the CI job name: `CI Validation & Build / Validate, Test, Dedup & Build`.
4. Set repository default branch to `develop` (optional, recommended so contributor PRs default to `develop` instead of `main`) while keeping Cloudflare Pages production bound to `main`.

## Stale Legacy Branch Cleanup

All 7 local legacy branches and `origin/feat/integrate-rebuilt-templates-454` are fully merged into `main` (`0` commits ahead). Once you have verified you no longer need them, clean them up safely with `-d` (never `-D`):

```bash
git branch -d feat/integrate-rebuilt-templates-454
git branch -d fix/rebuild-batch-01
git branch -d fix/rebuild-batch-02
git branch -d fix/rebuild-batch-03
git branch -d fix/rebuild-batch-04
git branch -d fix/rebuild-batch-05
git branch -d fix/rebuild-batch-06
git push origin --delete feat/integrate-rebuilt-templates-454
```

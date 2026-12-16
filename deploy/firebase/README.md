# Firebase Hosting Deploy Target (`firebase-static-01`)

Automated GitHub Actions CI/CD pool for **Firebase Auth/Firestore-connected portfolios and interactive web tools**.

## How Deploys Work

Deploys are dispatched through `.github/workflows/deploy-shards.yml` only when templates assigned to a Firebase shard or Firebase hosting configuration files change. GitHub Actions stages `_firebase_out` via `node scripts/stage-provider.js firebase _firebase_out --shard <shardId>` and publishes to Firebase Hosting.

## Required Setup

1. Generate a Firebase Service Account JSON key in **Firebase Console -> Project Settings -> Service Accounts** for your Firebase project.
2. Create a GitHub Environment matching the shard's `deploy.environment` in `deployments/shards.json` (default: `firebase-static-01`).
3. Add two secrets inside that Environment:
   - `FIREBASE_SERVICE_ACCOUNT` (service account JSON contents)
   - `FIREBASE_PROJECT_ID` (for example `portfolio4builders`)

To add a second Firebase account later, add a `firebase-static-02` entry to `deployments/shards.json` and create a matching `firebase-static-02` GitHub Environment with the same two secret names. See [SHARD-DEPLOY-PIPELINE.md](../../docs/architecture/SHARD-DEPLOY-PIPELINE.md).

## Live URL Pattern

`https://portfolio4builders.web.app/<category>/<role>/<slug>/index.html`

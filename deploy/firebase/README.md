# Firebase Hosting Deploy Target (`firebase-static-01`)

Automated GitHub Actions CI/CD pool for **Firebase Auth/Firestore-connected portfolios and interactive web tools**, solving Firebase Hosting's lack of native GitHub Pages-style auto-connect.

## Live URL Pattern
`https://portfolio4builders.web.app/<category>/<role>/<slug>/index.html`

## One-Time CI/CD Setup (2 Minutes)
1. Run `firebase init hosting:github` locally (or generate a Firebase Service Account JSON in Firebase Console -> Project Settings -> Service Accounts for project `portfolio4builders`).
2. Add the JSON contents as a GitHub Actions Repository Secret named:
   `FIREBASE_SERVICE_ACCOUNT_PORTFOLIO4BUILDERS`
3. Flip `firebase-static-01.activationState` from `"ready"` to `"live"` in `deployments/shards.json`.

Once configured, `.github/workflows/deploy-firebase.yml` automatically stages `_firebase_out` via `scripts/stage-provider.js firebase _firebase_out` and deploys on every push to `main`.

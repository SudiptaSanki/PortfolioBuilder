# Security Policy

## Supported Versions

Security fixes are applied to the latest state of the `main` branch and deployed to the live Showcase (`https://portfoliobuilders.pages.dev`) and active template shards.

| Branch / Surface | Supported |
| --- | --- |
| `main` (Showcase + Registry + MCP + Plugins) | Yes |
| Older commits / archived forks | No |

## Reporting a Vulnerability

Please **do not** open a public GitHub issue for security vulnerabilities, exposed credentials, or cross-origin/sandbox escapes.

1. Use GitHub's **Report a vulnerability** button under the **Security** tab (GitHub Private Vulnerability Reporting) for this repository.
2. Include the affected file path or URL, clear reproduction steps, and potential impact.
3. Never include real user credentials or private tokens in public comments or pull requests.

We aim to acknowledge reports within 72 hours and ship a fix or mitigation promptly once reproduced.

## Scope & Security Model

### In Scope
- Cross-site scripting (XSS), sandbox escapes, or `postMessage` bypasses in Visual Page Studio (`/labs/`), Effects Shelf, or template preview iframes.
- Unauthorized Firestore reads/writes bypassing [firestore.rules](../firestore.rules).
- Path traversal or arbitrary file reads in the local MCP server (`mcp/server.js`) or build scripts.
- Exposed server-side secrets, private keys, OAuth client secrets, or service account credentials.

### Out of Scope / Expected Behavior
- Client-side Firebase Web SDK configuration values (`NEXT_PUBLIC_FIREBASE_*`) loaded in browser bundles are public project identifiers by design. Data access is enforced by Firestore Security Rules and Google Cloud API key HTTP-referrer and API restrictions.
- Third-party contributor-hosted templates on external domains are isolated outside the showcase origin (`sandbox="allow-scripts"` or external links).
- Denial-of-service or volumetric load testing against free static hosting providers.

## Baseline Controls & Verification Ledger

All sensitive credentials remain out of git and are supplied solely via GitHub Actions Secrets, Cloudflare Pages Environment Variables, or local gitignored `.env` files.

| ID | Control | Standard | Status | Verification |
| --- | --- | --- | --- | --- |
| S-01 | Secret & credential hygiene (no `.env`, private keys, or hardcoded API keys in source; Firebase web config via `NEXT_PUBLIC_FIREBASE_*`) | OWASP A02/A04, SSDF | Active | `gitleaks git --redact` + CI tracked-secret gate |
| S-02 | Visual Studio & preview sandbox isolation (`sandbox="allow-scripts"`, `referrerPolicy="no-referrer"`, two-layer `blob:` tab shell, token + `ev.source` verified `postMessage`) | OWASP A05/A06, ASVS 5.0 | Active | `tests/studio-security-and-curation.test.js` + Playwright XSS canaries |
| S-03 | URL, CSS, rawtext, and upload sanitization (blocks `javascript:`, `vbscript:`, `data:text/html`, `data:image/svg+xml`, `</script>`, `</style>`; 2 MB raster image cap) | OWASP A05 | Active | `tests/studio-security-and-curation.test.js` |
| S-04 | Firestore RBAC and strict document schema validation (`users/{uid}/favorites`, read-only `admins/{uid}`, admin-gated `reviewDecisions`, default deny catch-all) | OWASP A01, API1/API3 | Active | `firestore.rules` review + Firebase deploy |
| S-05 | HTTP security headers (`Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`) | OWASP A02 | Active | `showcase/public/_headers` |
| S-06 | MCP server path traversal protection (blocks reads outside `templates/` and `agent-kit/`) | OWASP A01/A05 | Active | `tests/mcp-server.test.js` |
| S-07 | Dependency & supply-chain checks (`npm audit`, `osv-scanner`, zero runtime deps in root CLI/MCP/plugins) | OWASP A03, SSDF | Active | `npm --prefix showcase audit --omit=dev` + `osv-scanner` |
| S-08 | Static deploy isolation (`SECURITY.md`, `.env*`, `.map`, and tests excluded from `showcase/out/` deploys) | OWASP A02 | Active | `showcase/.cfignore` + `showcase/out/` inspection |

/**
 * check-provider-changes.js
 * Path-aware build guard for Vercel (ignoreCommand) and Netlify (ignore).
 *
 * Exit code contract (standard for Vercel ignoreCommand & Netlify ignore):
 *   0 -> NO relevant changes -> SKIP deployment cleanly (never fails!)
 *   1 -> Relevant files changed (or initial commit) -> PROCEED with build & deploy
 *
 * Usage:
 *   node scripts/check-provider-changes.js <vercel|netlify|cloudflare-pages|firebase>
 */

const { execSync } = require('child_process');
const path = require('path');

const repoRoot = path.resolve(__dirname, '..');
const provider = (process.argv[2] || '').trim().toLowerCase();

const WATCH_PREFIXES = {
  vercel: [
    'templates/static/nextjs/',
    'templates/ssr/nextjs/',
    'deploy/vercel/',
    'vercel.json',
    'scripts/stage-provider.js',
    'scripts/check-provider-changes.js',
    'deployments/shards.json',
  ],
  netlify: [
    'templates/static/vue/',
    'templates/static/svelte/',
    'templates/static/react/',
    'deploy/netlify/',
    'netlify.toml',
    'scripts/stage-provider.js',
    'scripts/check-provider-changes.js',
    'deployments/shards.json',
  ],
  'cloudflare-pages': [
    'templates/static/',
    'deploy/cloudflare-pages/',
    'scripts/stage-provider.js',
    'deployments/shards.json',
    'deployments/load-balancer.json',
  ],
  firebase: [
    'templates/static/',
    'deploy/firebase/',
    'firebase.json',
    'scripts/stage-provider.js',
    'deployments/shards.json',
  ],
};

const prefixes = WATCH_PREFIXES[provider];
if (!prefixes) {
  console.log(`[check-provider-changes] Unknown provider '${provider}' -> proceeding with build.`);
  process.exit(1);
}

try {
  // Check git diff between previous commit and HEAD
  const diffOut = execSync('git diff --name-only HEAD^ HEAD', {
    cwd: repoRoot,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
  });
  const changedFiles = diffOut
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (changedFiles.length === 0) {
    console.log(`[check-provider-changes] No changed files for '${provider}' -> skipping build.`);
    process.exit(0);
  }

  const matched = changedFiles.filter((file) =>
    prefixes.some((prefix) => file === prefix || file.startsWith(prefix))
  );

  if (matched.length > 0) {
    console.log(
      `[check-provider-changes] Detected ${matched.length} relevant file(s) for '${provider}' -> building.`
    );
    process.exit(1);
  }

  console.log(
    `[check-provider-changes] 0 of ${changedFiles.length} changed files affect '${provider}' -> skipping build.`
  );
  process.exit(0);
} catch {
  // Shallow clone or first commit: proceed safely with build
  console.log(`[check-provider-changes] Unable to compute git diff for '${provider}' -> proceeding with build.`);
  process.exit(1);
}

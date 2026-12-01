/**
 * check-provider-changes.js
 * Path-aware build guard for Vercel (ignoreCommand) and Netlify (ignore).
 *
 * Exit code contract (standard for Vercel ignoreCommand & Netlify ignore):
 *   0 -> NO relevant changes -> SKIP deployment cleanly (never fails)
 *   1 -> Relevant files changed (or no prior deploy) -> PROCEED with build & deploy
 *
 * Usage:
 *   node scripts/check-provider-changes.js <vercel|netlify|cloudflare-pages|firebase>
 */

const { execFileSync } = require('child_process');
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

// On Vercel, if there is no previous successful deployment SHA on record, always build first.
if (provider === 'vercel' && process.env.VERCEL && !process.env.VERCEL_GIT_PREVIOUS_SHA) {
  console.log('[check-provider-changes] No prior Vercel deployment SHA -> proceeding with initial build.');
  process.exit(1);
}

try {
  // Use execFileSync + HEAD~1..HEAD (never HEAD^ which gets mangled by Windows cmd.exe)
  const diffRange =
    provider === 'vercel' && process.env.VERCEL_GIT_PREVIOUS_SHA && process.env.VERCEL_GIT_COMMIT_SHA
      ? [process.env.VERCEL_GIT_PREVIOUS_SHA, process.env.VERCEL_GIT_COMMIT_SHA]
      : ['HEAD~1', 'HEAD'];

  const diffOut = execFileSync('git', ['diff', '--name-only', ...diffRange], {
    cwd: repoRoot,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
  });

  const changedFiles = diffOut
    .split(/\r?\n/)
    .map((s) => s.trim().replace(/\\/g, '/'))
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
  // Shallow clone or unavailable diff range: proceed safely with build
  console.log(`[check-provider-changes] Diff unavailable for '${provider}' -> proceeding with build.`);
  process.exit(1);
}

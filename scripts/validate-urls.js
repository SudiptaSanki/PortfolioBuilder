/**
 * validate-urls.js
 * Live preview URL & iframe-embeddability verifier for Portfolio Builder.
 *
 * Modes:
 *   node scripts/validate-urls.js                      # sample first 10 templates
 *   node scripts/validate-urls.js --all                # check all catalog templates
 *   node scripts/validate-urls.js --external           # check all contributor-hosted templates (Track 1 + Track 2)
 *   node scripts/validate-urls.js --changed            # PR gate: check only added/modified contributor-hosted entries
 *   node scripts/validate-urls.js --external --update-status [--threshold 3]
 *                                                      # Weekly bot: sync embeddable & flip status after N failures
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const repoRoot = path.resolve(__dirname, '..');
const templatesRoot = path.join(repoRoot, 'templates');
const communityRoot = path.join(repoRoot, 'registry', 'community');
const healthLedgerPath = path.join(repoRoot, 'deployments', 'community-health.json');

const SHOWCASE_ORIGIN = 'https://portfoliobuilders.pages.dev';

function isContributorHosted(data) {
  const dep = data.deployment || {};
  return (
    dep.type === 'contributor-hosted' ||
    dep.type === 'external' ||
    dep.managedBy === 'contributor' ||
    dep.shard === 'contributor-external'
  );
}

function walkManifestFiles() {
  const results = [];

  function scanTemplates(dir) {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (['node_modules', '.git', 'dist', 'out'].includes(entry.name)) continue;
        scanTemplates(full);
      } else if (entry.isFile() && entry.name === 'template.json') {
        results.push({ filePath: full, track: 'track-1' });
      }
    }
  }

  function scanCommunity(dir) {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name.startsWith('_') || entry.name.startsWith('.')) continue;
        scanCommunity(full);
      } else if (entry.isFile() && entry.name.endsWith('.json') && !entry.name.startsWith('_')) {
        results.push({ filePath: full, track: 'track-2' });
      }
    }
  }

  scanTemplates(templatesRoot);
  scanCommunity(communityRoot);
  return results;
}

function detectEmbeddable(headers) {
  const xfo = (headers.get('x-frame-options') || '').trim().toUpperCase();
  if (xfo.includes('DENY') || xfo.includes('SAMEORIGIN')) {
    return { embeddable: false, reason: `X-Frame-Options: ${xfo}` };
  }

  const csp = headers.get('content-security-policy') || '';
  const faMatch = csp.match(/frame-ancestors\s+([^;]+)/i);
  if (faMatch) {
    const tokens = faMatch[1]
      .trim()
      .split(/\s+/)
      .map((t) => t.toLowerCase());
    const allowed = tokens.some(
      (t) =>
        t === '*' ||
        t === 'https:' ||
        t === 'https://*.pages.dev' ||
        t === SHOWCASE_ORIGIN ||
        t === '*.pages.dev'
    );
    if (!allowed) {
      return { embeddable: false, reason: `CSP frame-ancestors: ${faMatch[1].trim()}` };
    }
  }

  return { embeddable: true, reason: 'Framing permitted' };
}

async function probeUrl(url, timeoutMs = 10000) {
  try {
    const res = await fetch(url, {
      method: 'GET',
      redirect: 'follow',
      signal: AbortSignal.timeout(timeoutMs),
      headers: {
        'User-Agent': 'PortfolioBuilder-HealthChecker/2.0',
        Accept: 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.8',
      },
    });
    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    const isHtml = contentType.includes('text/html') || contentType.includes('application/xhtml');
    const framing = detectEmbeddable(res.headers);

    if (res.status >= 200 && res.status < 300 && isHtml) {
      let bodySample = '';
      try {
        const text = await res.text();
        bodySample = text.slice(0, 16384);
      } catch {
        // Ignore body read error
      }
      if (/Yes,\s*proceed to preview|You are opening a CodeSandbox preview/i.test(bodySample)) {
        return {
          ok: true,
          status: res.status,
          finalUrl: res.url,
          embeddable: false,
          framingReason: 'CodeSandbox preview interstitial',
        };
      }
      return {
        ok: true,
        status: res.status,
        finalUrl: res.url,
        embeddable: framing.embeddable,
        framingReason: framing.reason,
      };
    }

    return {
      ok: false,
      status: res.status,
      embeddable: false,
      error: !isHtml ? `Non-HTML content-type (${contentType || 'missing'})` : `HTTP ${res.status}`,
    };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      embeddable: false,
      error: err?.name === 'TimeoutError' ? 'Request Timeout' : err?.message || 'Network error',
    };
  }
}

function getChangedFiles() {
  const candidates = ['git diff --name-only origin/main...HEAD', 'git diff --name-only HEAD^ HEAD'];
  for (const cmd of candidates) {
    try {
      const out = execSync(cmd, { cwd: repoRoot, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
      return out
        .split(/\r?\n/)
        .map((s) => s.trim().replace(/\\/g, '/'))
        .filter(Boolean);
    } catch {
      // Try next git base
    }
  }
  return [];
}

async function run() {
  const args = process.argv.slice(2);
  const isAll = args.includes('--all');
  const isExternal = args.includes('--external');
  const isChanged = args.includes('--changed');
  const updateStatus = args.includes('--update-status');
  const failOnError = args.includes('--strict') || isChanged;
  const thresholdIdx = args.indexOf('--threshold');
  const failThreshold = thresholdIdx !== -1 ? Number(args[thresholdIdx + 1] || 3) : 3;

  const allFiles = walkManifestFiles();
  let targets = [];

  if (isChanged) {
    const changed = new Set(getChangedFiles());
    for (const item of allFiles) {
      const rel = path.relative(repoRoot, item.filePath).replace(/\\/g, '/');
      if (!changed.has(rel)) continue;
      const data = JSON.parse(fs.readFileSync(item.filePath, 'utf8'));
      if (isContributorHosted(data)) {
        targets.push({ ...item, rel, data });
      }
    }
    if (targets.length === 0) {
      console.log('No modified contributor-hosted manifests in diff. External URL check passed.');
      return;
    }
  } else {
    for (const item of allFiles) {
      const rel = path.relative(repoRoot, item.filePath).replace(/\\/g, '/');
      const data = JSON.parse(fs.readFileSync(item.filePath, 'utf8'));
      if (isExternal && !isContributorHosted(data)) continue;
      targets.push({ ...item, rel, data });
    }
    if (!isAll && !isExternal) {
      targets = targets.slice(0, 10);
    }
  }

  console.log(`Checking ${targets.length} template URL(s)...\n`);
  if (targets.length === 0) {
    console.log('No matching contributor-hosted templates found.');
    return;
  }

  const ledger = fs.existsSync(healthLedgerPath)
    ? JSON.parse(fs.readFileSync(healthLedgerPath, 'utf8'))
    : { lastRun: null, entries: {} };
  if (!ledger.entries) ledger.entries = {};

  let okCount = 0;
  let failCount = 0;
  let modifiedCount = 0;

  for (const item of targets) {
    const { data, filePath } = item;
    const url = data.deployment?.liveUrl;
    if (!url) {
      console.log(`[-] ${data.id}: Missing liveUrl`);
      failCount++;
      continue;
    }

    process.stdout.write(`Checking ${data.id} (${url})... `);
    const result = await probeUrl(url);
    const prev = ledger.entries[data.id] || { consecutiveFailures: 0 };

    if (result.ok) {
      okCount++;
      console.log(`OK (${result.status}, embeddable=${result.embeddable})`);
      ledger.entries[data.id] = {
        liveUrl: url,
        lastChecked: new Date().toISOString(),
        lastStatus: result.status,
        embeddable: result.embeddable,
        framingReason: result.framingReason,
        consecutiveFailures: 0,
      };

      if (updateStatus) {
        let changedFile = false;
        if (data.deployment.embeddable !== result.embeddable) {
          data.deployment.embeddable = result.embeddable;
          changedFile = true;
        }
        if (data.deployment.status === 'broken') {
          data.deployment.status = 'active';
          changedFile = true;
        }
        if (changedFile) {
          fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf8');
          modifiedCount++;
        }
      }
    } else {
      failCount++;
      const strikes = (prev.consecutiveFailures || 0) + 1;
      console.log(`FAIL (${result.error}, strikes=${strikes}/${failThreshold})`);
      ledger.entries[data.id] = {
        liveUrl: url,
        lastChecked: new Date().toISOString(),
        lastStatus: result.status,
        embeddable: false,
        lastError: result.error,
        consecutiveFailures: strikes,
      };

      if (updateStatus && strikes >= failThreshold && data.deployment.status !== 'broken') {
        data.deployment.status = 'broken';
        data.deployment.embeddable = false;
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf8');
        modifiedCount++;
        console.log(`  -> Marked '${data.id}' as status='broken' after ${strikes} consecutive failures.`);
      }
    }
  }

  if (updateStatus) {
    ledger.lastRun = new Date().toISOString();
    fs.writeFileSync(healthLedgerPath, JSON.stringify(ledger, null, 2) + '\n', 'utf8');
    console.log(`\nUpdated ${modifiedCount} manifest(s) and wrote deployments/community-health.json.`);
  }

  console.log(`\nURL Check Completed: ${okCount} reachable, ${failCount} issue(s).`);
  if (failOnError && failCount > 0) {
    process.exit(1);
  }
}

run();

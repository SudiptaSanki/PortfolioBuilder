/**
 * stage-provider.js
 * Isolated per-provider deployment stager for Portfolio Builder.
 * Stages ONLY templates assigned to the target provider into clean subpath folders
 * (<outDir>/<category>/<role>/<slug>/) so each hosting account stays scoped strictly
 * to its own tech stack and never builds unrelated templates.
 *
 * Usage:
 *   node scripts/stage-provider.js <provider> [outDir] [--shard <id>] [--dry-run]
 *   Providers: github-pages | vercel | netlify | cloudflare-pages | firebase
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { execSync } = require('child_process');

const repoRoot = path.resolve(__dirname, '..');
const templatesRoot = path.join(repoRoot, 'templates');
const redirectsPath = path.join(repoRoot, 'deployments', 'redirects.json');
const shardsPath = path.join(repoRoot, 'deployments', 'shards.json');

const DEFAULT_OUT_DIRS = {
  'github-pages': '_site',
  vercel: '.vercel_out',
  netlify: '_netlify_out',
  'cloudflare-pages': '_cf_out',
  firebase: '_firebase_out',
};

const SKIP_NAMES = new Set(['node_modules', '.git', 'template.json', 'run.bat', 'sandbox.config.json']);

function findTemplateMetas(dir, list = []) {
  if (!fs.existsSync(dir)) return list;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (['node_modules', '.git', 'dist', 'out'].includes(entry.name)) continue;
      findTemplateMetas(full, list);
    } else if (entry.isFile() && entry.name === 'template.json') {
      list.push(full);
    }
  }
  return list;
}

function copyCleanDir(srcDir, destDir) {
  fs.mkdirSync(destDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    if (SKIP_NAMES.has(entry.name)) continue;
    const src = path.join(srcDir, entry.name);
    const dst = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      copyCleanDir(src, dst);
    } else if (entry.isFile()) {
      fs.copyFileSync(src, dst);
    }
  }
}

function resolvePublishSource(templateDir, data) {
  const fw = (data.framework || 'html').toLowerCase();
  const outCandidate = path.join(templateDir, 'out');
  const distCandidate = path.join(templateDir, 'dist');

  if (fw === 'nextjs') {
    if (fs.existsSync(outCandidate)) return outCandidate;
    if (fs.existsSync(path.join(templateDir, 'package.json'))) {
      console.log(`  Building Next.js template ${data.id}...`);
      execSync('npm ci --no-audit --no-fund && npm run build', { cwd: templateDir, stdio: 'inherit' });
      if (fs.existsSync(outCandidate)) return outCandidate;
    }
  }

  if (fw === 'react' || fw === 'vue' || fw === 'svelte' || fw === 'astro') {
    if (fs.existsSync(distCandidate)) return distCandidate;
    if (fs.existsSync(path.join(templateDir, 'package.json'))) {
      console.log(`  Building ${fw} template ${data.id}...`);
      execSync('npm ci --no-audit --no-fund && npm run build', { cwd: templateDir, stdio: 'inherit' });
      if (fs.existsSync(distCandidate)) return distCandidate;
    }
  }

  return templateDir;
}

function emitRedirectStub(outDir, cleanOld, targetHref, canonicalUrl) {
  const stubDir = path.join(outDir, cleanOld);
  const stubFile = path.join(stubDir, 'index.html');
  fs.mkdirSync(stubDir, { recursive: true });
  fs.writeFileSync(
    stubFile,
    `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Moved | Portfolio Builder</title>
  <meta http-equiv="refresh" content="0;url=${targetHref}">
  <link rel="canonical" href="${canonicalUrl}">
  <script>window.location.replace(${JSON.stringify(targetHref)});</script>
</head>
<body>
  <p>This template moved to <a href="${targetHref}">${canonicalUrl}</a>.</p>
</body>
</html>
`,
    'utf8'
  );
}

function writeShardDirectoryIndex(outDir, provider, shardInfo, stagedItems) {
  const indexFile = path.join(outDir, 'index.html');
  if (fs.existsSync(indexFile)) return; // Never overwrite an explicit root page

  const rows = stagedItems
    .map((item) => {
      const href = `./${item.deployPath}/`;
      const searchBlob = [
        item.name,
        item.role,
        item.stack,
        item.deployPath,
        item.description || '',
        ...(item.tags || []),
        ...(item.aliases || []),
      ]
        .join(' ')
        .toLowerCase();
      return `      <li data-search="${escapeHtml(searchBlob)}">
        <a href="${href}">
          <span class="name">${escapeHtml(item.name)}</span>
          <span class="meta">${escapeHtml(item.role)} &middot; ${escapeHtml(item.stack)} &middot; /${escapeHtml(item.deployPath)}</span>
        </a>
      </li>`;
    })
    .join('\n');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(shardInfo?.name || provider)} | Portfolio Builder</title>
  <style>
    :root { color-scheme: dark; }
    body { margin: 0; font-family: system-ui, -apple-system, sans-serif; background: #09090b; color: #f4f4f5; }
    main { max-width: 860px; margin: 0 auto; padding: 48px 24px; }
    h1 { font-size: 26px; font-weight: 600; margin: 0 0 8px; letter-spacing: -0.02em; }
    p { color: #a1a1aa; font-size: 14px; margin: 0 0 20px; line-height: 1.6; }
    .actions { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin-bottom: 24px; }
    a.home { display: inline-flex; align-items: center; padding: 9px 14px; border-radius: 8px; background: #f4f4f5; color: #09090b; font-size: 13px; font-weight: 600; text-decoration: none; }
    a.home:hover { background: #ffffff; }
    .search-box { position: relative; flex: 1; min-width: 240px; display: flex; align-items: center; border-radius: 9px; border: 1px solid #27272a; background: #111114; }
    .search-box:focus-within { border-color: #71717a; }
    .search-icon { position: absolute; left: 12px; width: 16px; height: 16px; color: #a1a1aa; pointer-events: none; }
    .search-box input { width: 100%; height: 38px; padding: 0 36px 0 38px; border: 0; background: transparent; color: #f4f4f5; font-size: 13px; outline: none; }
    .search-box input::placeholder { color: #71717a; }
    .clear-btn { position: absolute; right: 8px; display: none; border: 0; background: transparent; color: #a1a1aa; font-size: 16px; cursor: pointer; padding: 2px 6px; }
    .clear-btn.visible { display: inline-block; }
    .count { font-size: 12px; color: #71717a; margin: 0 0 12px; font-family: ui-monospace, monospace; }
    ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 10px; }
    li a { display: block; padding: 14px 16px; border-radius: 10px; border: 1px solid #1f1f24; background: #111114; color: #f4f4f5; text-decoration: none; }
    li a:hover { border-color: #3f3f48; }
    li.hidden { display: none; }
    .name { display: block; font-size: 15px; font-weight: 600; }
    .meta { display: block; margin-top: 4px; font-size: 12px; color: #a1a1aa; font-family: ui-monospace, monospace; }
    .empty { display: none; padding: 20px; border-radius: 10px; border: 1px solid #1f1f24; background: #111114; color: #a1a1aa; font-size: 13px; }
    .empty a { color: #f4f4f5; text-decoration: underline; }
  </style>
</head>
<body>
  <main>
    <h1>${escapeHtml(shardInfo?.name || provider)}</h1>
    <p>Dedicated hosting shard for <strong>${escapeHtml(provider)}</strong> (${stagedItems.length} deployed ${stagedItems.length === 1 ? 'template' : 'templates'}). Search this shard below or browse the full catalog on Portfolio Builder.</p>
    <div class="actions">
      <div class="search-box" role="search">
        <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        <input id="shard-search" type="search" placeholder="Search by name, 3D, cyberpunk, fantasy, bento, role..." aria-label="Search templates on this shard" autocomplete="off" spellcheck="false">
        <button id="shard-clear" class="clear-btn" type="button" aria-label="Clear search">&times;</button>
      </div>
      <a id="showcase-link" class="home" href="https://portfoliobuilders.pages.dev/templates/">Browse Full Gallery</a>
    </div>
    <p id="shard-count" class="count">Showing ${stagedItems.length} of ${stagedItems.length}</p>
    <ul id="shard-list">
${rows || '      <li><span class="meta">No templates currently assigned to this shard.</span></li>'}
    </ul>
    <div id="shard-empty" class="empty">
      No exact match on this shard. <a id="empty-showcase-link" href="https://portfoliobuilders.pages.dev/templates/">Search all templates in the main gallery</a>.
    </div>
  </main>
  <script>
    (function () {
      var input = document.getElementById('shard-search');
      var clearBtn = document.getElementById('shard-clear');
      var countEl = document.getElementById('shard-count');
      var emptyEl = document.getElementById('shard-empty');
      var showcaseLink = document.getElementById('showcase-link');
      var emptyShowcaseLink = document.getElementById('empty-showcase-link');
      var items = Array.prototype.slice.call(document.querySelectorAll('#shard-list li[data-search]'));
      var total = items.length;
      var filler = { website: 1, websites: 1, portfolio: 1, portfolios: 1, template: 1, templates: 1, site: 1, sites: 1, design: 1, page: 1 };
      function editNear(a, b) {
        if (Math.abs(a.length - b.length) > 1) return false;
        if (a === b) return true;
        var i = 0, j = 0, edits = 0;
        while (i < a.length && j < b.length) {
          if (a[i] === b[j]) { i++; j++; continue; }
          if (++edits > 1) return false;
          if (a.length > b.length) i++;
          else if (b.length > a.length) j++;
          else { i++; j++; }
        }
        return true;
      }
      function tokenMatches(tok, blob, words) {
        if (blob.indexOf(tok) !== -1) return true;
        if (tok.length >= 4) {
          for (var w = 0; w < words.length; w++) {
            if (words[w].length >= 4 && editNear(tok, words[w])) return true;
          }
        }
        return false;
      }
      function filter() {
        var raw = (input.value || '').trim();
        clearBtn.classList.toggle('visible', raw.length > 0);
        var url = raw ? 'https://portfoliobuilders.pages.dev/templates/?q=' + encodeURIComponent(raw) : 'https://portfoliobuilders.pages.dev/templates/';
        showcaseLink.href = url;
        emptyShowcaseLink.href = url;
        var rawTokens = raw.toLowerCase().replace(/[^a-z0-9+#-]+/g, ' ').split(/\\s+/).filter(Boolean);
        var tokens = rawTokens.filter(function (t) { return !filler[t]; });
        if (!tokens.length) tokens = rawTokens;
        var shown = 0;
        for (var i = 0; i < items.length; i++) {
          var li = items[i];
          var blob = li.getAttribute('data-search') || '';
          var words = blob.split(/[^a-z0-9]+/).filter(Boolean);
          var ok = !tokens.length || tokens.every(function (t) { return tokenMatches(t, blob, words); });
          li.classList.toggle('hidden', !ok);
          if (ok) shown++;
        }
        countEl.textContent = 'Showing ' + shown + ' of ' + total;
        emptyEl.style.display = shown === 0 && total > 0 ? 'block' : 'none';
      }
      input.addEventListener('input', filter);
      clearBtn.addEventListener('click', function () { input.value = ''; filter(); input.focus(); });
    })();
  </script>
</body>
</html>
`;
  fs.writeFileSync(indexFile, html, 'utf8');
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const VENDOR_DEDUP_NAMES = new Set([
  'gsap.min.js',
  'ScrollTrigger.min.js',
  'lenis.min.js',
  'three.min.js',
]);
const VENDOR_MIN_BYTES = 25 * 1024;

function walkTemplateFiles(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkTemplateFiles(full, out);
    } else if (entry.isFile()) {
      out.push(full);
    }
  }
  return out;
}

function deduplicateStagedVendors(outDir, stagedItems) {
  const byHash = new Map();
  const tplFilesCache = new Map();

  for (const item of stagedItems) {
    const tplRoot = path.join(outDir, item.deployPath);
    if (!fs.existsSync(tplRoot)) continue;
    const files = walkTemplateFiles(tplRoot);
    tplFilesCache.set(tplRoot, files);

    for (const filePath of files) {
      const basename = path.basename(filePath);
      if (!VENDOR_DEDUP_NAMES.has(basename)) continue;
      const stat = fs.statSync(filePath);
      if (stat.size < VENDOR_MIN_BYTES) continue;

      const sha256 = crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
      const key = `${basename}::${sha256}`;
      if (!byHash.has(key)) {
        byHash.set(key, { basename, sha8: sha256.slice(0, 8), size: stat.size, entries: [] });
      }
      byHash.get(key).entries.push({ tplRoot, filePath, basename, size: stat.size });
    }
  }

  const sharedVendorDir = path.join(outDir, '_shared', 'vendor');
  let dedupedFiles = 0;
  let savedBytes = 0;

  for (const group of byHash.values()) {
    if (group.entries.length < 3) continue;

    const canonicalName = `${group.sha8}-${group.basename}`;
    const canonicalPath = path.join(sharedVendorDir, canonicalName);
    let canonicalWritten = false;

    for (const entry of group.entries) {
      const files = tplFilesCache.get(entry.tplRoot) || [];
      const nonVendorCodeFiles = files.filter((f) => {
        const ext = path.extname(f).toLowerCase();
        return (
          (ext === '.js' || ext === '.css') &&
          f !== entry.filePath &&
          !VENDOR_DEDUP_NAMES.has(path.basename(f)) &&
          fs.existsSync(f)
        );
      });
      const dynamicallyReferenced = nonVendorCodeFiles.some((f) =>
        fs.readFileSync(f, 'utf8').includes(entry.basename)
      );
      if (dynamicallyReferenced) continue;

      const htmlFiles = files.filter((f) => path.extname(f).toLowerCase() === '.html');
      let rewroteAny = false;

      for (const htmlFile of htmlFiles) {
        const htmlDir = path.dirname(htmlFile);
        const origHtml = fs.readFileSync(htmlFile, 'utf8');
        let changed = false;

        const nextHtml = origHtml.replace(
          /(<script\b[^>]*\bsrc\s*=\s*)(["'])([^"']+)\2([^>]*>)/gi,
          (fullMatch, prefix, quote, srcVal, suffix) => {
            const cleanSrc = srcVal.split(/[?#]/)[0];
            if (!cleanSrc || /^(?:https?:)?\/\//i.test(cleanSrc) || cleanSrc.startsWith('data:')) {
              return fullMatch;
            }
            const resolvedSrc = cleanSrc.startsWith('/')
              ? path.join(outDir, cleanSrc.replace(/^\/+/, ''))
              : path.resolve(htmlDir, cleanSrc);
            if (path.normalize(resolvedSrc) !== path.normalize(entry.filePath)) {
              return fullMatch;
            }

            const relShared = path.posix.relative(
              htmlDir.replace(/\\/g, '/'),
              canonicalPath.replace(/\\/g, '/')
            );
            changed = true;
            rewroteAny = true;
            return `${prefix}${quote}${relShared}${quote}${suffix}`;
          }
        );

        if (changed) {
          if (!canonicalWritten) {
            fs.mkdirSync(sharedVendorDir, { recursive: true });
            fs.copyFileSync(entry.filePath, canonicalPath);
            canonicalWritten = true;
          }
          fs.writeFileSync(htmlFile, nextHtml, 'utf8');
        }
      }

      if (!rewroteAny) continue;

      const stillContainsLocalRef = htmlFiles.some((f) =>
        fs.readFileSync(f, 'utf8').includes(`/${entry.basename}`) ||
        new RegExp(`["'](?:\\.?/)?${entry.basename.replace(/\./g, '\\.')}["']`).test(
          fs.readFileSync(f, 'utf8')
        )
      );
      if (!stillContainsLocalRef) {
        fs.unlinkSync(entry.filePath);
        dedupedFiles++;
        savedBytes += entry.size;
        const parentDir = path.dirname(entry.filePath);
        try {
          if (fs.existsSync(parentDir) && fs.readdirSync(parentDir).length === 0) {
            fs.rmdirSync(parentDir);
          }
        } catch {
          // Ignore non-empty directory
        }
      }
    }
  }

  return { dedupedFiles, savedBytes };
}

function parseArgs(argv) {
  const positionals = [];
  let shardId = '';
  let dryRun = false;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--dry-run') {
      dryRun = true;
    } else if (arg === '--shard') {
      const next = argv[i + 1];
      if (!next || next.startsWith('--')) {
        console.error('Missing value for --shard');
        process.exit(1);
      }
      shardId = next.trim();
      i++;
    } else if (arg.startsWith('--shard=')) {
      shardId = arg.slice('--shard='.length).trim();
      if (!shardId) {
        console.error('Missing value for --shard=');
        process.exit(1);
      }
    } else if (arg.startsWith('--')) {
      console.error(`Unknown option: ${arg}`);
      process.exit(1);
    } else {
      positionals.push(arg);
    }
  }

  return {
    provider: (positionals[0] || '').trim().toLowerCase(),
    outDirArg: positionals[1] ? positionals[1].trim() : '',
    shardId,
    dryRun,
  };
}

function main() {
  const { provider, outDirArg, shardId, dryRun } = parseArgs(process.argv.slice(2));
  if (!provider || !DEFAULT_OUT_DIRS[provider]) {
    console.error(`Usage: node scripts/stage-provider.js <${Object.keys(DEFAULT_OUT_DIRS).join('|')}> [outDir] [--shard <id>] [--dry-run]`);
    process.exit(1);
  }

  const outDir = outDirArg
    ? path.resolve(process.cwd(), outDirArg)
    : path.join(repoRoot, DEFAULT_OUT_DIRS[provider]);
  const shardsDoc = fs.existsSync(shardsPath) ? JSON.parse(fs.readFileSync(shardsPath, 'utf8')) : { shards: [] };
  const allShards = Array.isArray(shardsDoc.shards) ? shardsDoc.shards : [];
  const defaultProviderShard = allShards.find((s) => s.provider === provider);

  let shardInfo = defaultProviderShard;
  if (shardId) {
    shardInfo = allShards.find((s) => s.id === shardId);
    if (!shardInfo) {
      console.error(`Shard '${shardId}' does not exist in deployments/shards.json.`);
      process.exit(1);
    }
    if (shardInfo.provider !== provider) {
      console.error(`Shard '${shardId}' belongs to provider '${shardInfo.provider}', not '${provider}'.`);
      process.exit(1);
    }
  }

  const isPrimaryProviderShard = Boolean(
    shardId && defaultProviderShard && defaultProviderShard.id === shardId
  );

  const metaFiles = findTemplateMetas(templatesRoot);
  const selected = [];

  for (const mf of metaFiles) {
    const data = JSON.parse(fs.readFileSync(mf, 'utf8'));
    const dep = data.deployment || {};
    // Strictly skip contributor-hosted / externally managed templates so our own
    // hosting accounts never attempt to build or deploy a contributor's personal site.
    if (
      dep.managedBy === 'contributor' ||
      dep.type === 'contributor-hosted' ||
      dep.type === 'external' ||
      dep.shard === 'contributor-external'
    ) {
      continue;
    }
    if (dep.provider !== provider) continue;
    if (dep.status && dep.status !== 'active') continue;
    if (shardId) {
      if (dep.shard) {
        if (dep.shard !== shardId) continue;
      } else if (!isPrimaryProviderShard) {
        continue;
      }
    }

    const templateDir = path.dirname(mf);
    const relFromTemplates = path.relative(templatesRoot, templateDir).replace(/\\/g, '/').split('/');
    const fallbackDeployPath = relFromTemplates.slice(2).join('/');
    const deployPath = (dep.path || fallbackDeployPath).replace(/^\/+|\/+$/g, '');

    selected.push({ data, templateDir, deployPath });
  }

  selected.sort((a, b) => a.deployPath.localeCompare(b.deployPath));

  if (dryRun) {
    console.log(`[dry-run] ${provider} ${shardId || 'all'}: ${selected.length} templates`);
    for (const entry of selected) {
      console.log(`  ${entry.data.id} -> ${entry.deployPath}`);
    }
    return;
  }

  if (fs.existsSync(outDir)) {
    fs.rmSync(outDir, { recursive: true, force: true });
  }
  fs.mkdirSync(outDir, { recursive: true });

  const stagedItems = [];
  for (const entry of selected) {
    const { data, templateDir, deployPath } = entry;
    const pubSrc = resolvePublishSource(templateDir, data);
    const destDir = path.join(outDir, deployPath);
    copyCleanDir(pubSrc, destDir);

    stagedItems.push({
      id: data.id,
      name: data.name || data.id,
      role: data.role || '',
      stack: data.stack || data.framework || '',
      tags: Array.isArray(data.tags) ? data.tags : [],
      aliases: Array.isArray(data.aliases) ? data.aliases : [],
      description: data.description || '',
      deployPath,
    });
  }

  stagedItems.sort((a, b) => a.deployPath.localeCompare(b.deployPath));

  const dedupStats =
    provider === 'vercel'
      ? { dedupedFiles: 0, savedBytes: 0 }
      : deduplicateStagedVendors(outDir, stagedItems);

  // Provider-specific static artifacts
  if (provider === 'github-pages') {
    fs.writeFileSync(path.join(outDir, '.nojekyll'), '', 'utf8');
    let redirectCount = 0;
    if (fs.existsSync(redirectsPath)) {
      const rData = JSON.parse(fs.readFileSync(redirectsPath, 'utf8'));
      const internalMap = rData.redirects || {};
      for (const [oldRel, newRel] of Object.entries(internalMap)) {
        const cleanOld = oldRel.replace(/^\/+|\/+$/g, '');
        const cleanNew = newRel.replace(/^\/+|\/+$/g, '');
        if (!cleanOld || !cleanNew || cleanOld === cleanNew) continue;
        const relTarget = path.posix.relative(`/${cleanOld}`, `/${cleanNew}`) + '/index.html';
        const canonicalUrl = `https://sudiptasanki.github.io/PortfolioBuilder/${cleanNew}/index.html`;
        emitRedirectStub(outDir, cleanOld, relTarget, canonicalUrl);
        redirectCount++;
      }

      const externalMap = rData.externalRedirects || {};
      for (const [oldRel, absTarget] of Object.entries(externalMap)) {
        const cleanOld = oldRel.replace(/^\/+|\/+$/g, '');
        if (!cleanOld || !absTarget) continue;
        emitRedirectStub(outDir, cleanOld, absTarget, absTarget);
        redirectCount++;
      }
    }
    console.log(
      `Staged ${stagedItems.length} templates + ${redirectCount} redirects for '${provider}' -> ${path.relative(repoRoot, outDir)} ` +
      `(vendor dedup: ${dedupStats.dedupedFiles} files, ${(dedupStats.savedBytes / (1024 * 1024)).toFixed(2)} MB saved)`
    );
  } else {
    if (provider === 'cloudflare-pages' || provider === 'netlify') {
      const headersContent = [
        '/*',
        "  Content-Security-Policy: frame-ancestors 'self' https://*.pages.dev https://*.portfoliobuilders.dev https://sudiptasanki.github.io http://localhost:*",
        '  X-Content-Type-Options: nosniff',
        '  Cache-Control: public, max-age=31536000, immutable',
        '',
        '/*.html',
        '  Cache-Control: public, max-age=3600',
        '',
      ].join('\n');
      fs.writeFileSync(path.join(outDir, '_headers'), headersContent, 'utf8');
    }

    writeShardDirectoryIndex(outDir, provider, shardInfo, stagedItems);
    console.log(
      `Staged ${stagedItems.length} templates for '${provider}' -> ${path.relative(repoRoot, outDir)} ` +
      `(vendor dedup: ${dedupStats.dedupedFiles} files, ${(dedupStats.savedBytes / (1024 * 1024)).toFixed(2)} MB saved)`
    );
  }
}

if (require.main === module) {
  main();
}

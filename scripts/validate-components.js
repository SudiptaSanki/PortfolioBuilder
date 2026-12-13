/**
 * validate-components.js
 * Automated validator for Portfolio Builder UI components, standalone packs,
 * Shape Forge SVG Studio, and browser dev tools.
 *
 * Checks:
 *   - Unique IDs/slugs across packs and tools
 *   - Required index.html entrypoints
 *   - Valid JSON metadata (pack.json / index.json / tool.json)
 *   - No forbidden root-relative asset paths (/...) inside HTML files
 *   - No committed node_modules/ or .env secrets
 *   - File size budgets (Cloudflare Pages 25 MB single-file ceiling)
 *   - Effects Shelf core integrity
 */

const fs = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '..');
const publicRoot = path.join(repoRoot, 'showcase', 'public');
const packsRoot = path.join(publicRoot, 'component-packs');
const devToolsRoot = path.join(publicRoot, 'dev-tools');
const svgStudioRoot = path.join(publicRoot, 'svg-studio');
const effectsShelfRoot = path.join(publicRoot, 'effects-shelf');
const componentsMetaPath = path.join(repoRoot, 'showcase', 'src', 'data', 'components-meta.json');

const MAX_SINGLE_FILE_BYTES = 20 * 1024 * 1024;
const ROOT_REL_RE = /(?:href|src)=["'](\/[^"'/][^"']*)["']/g;

function scanDirSafety(dir, label) {
  const errors = [];
  let fileCount = 0;
  let totalBytes = 0;

  function walk(curr) {
    if (!fs.existsSync(curr)) return;
    for (const entry of fs.readdirSync(curr, { withFileTypes: true })) {
      const full = path.join(curr, entry.name);
      if (entry.isDirectory()) {
        if (entry.name === 'node_modules') {
          errors.push(`${label}: forbidden 'node_modules/' directory found`);
          continue;
        }
        if (entry.name === '.git') continue;
        walk(full);
      } else if (entry.isFile()) {
        fileCount++;
        if (/^\.env(\..+)?$/i.test(entry.name) && entry.name.toLowerCase() !== '.env.example') {
          errors.push(`${label}: forbidden secrets file '${entry.name}'`);
        }
        const sz = fs.statSync(full).size;
        totalBytes += sz;
        if (sz > MAX_SINGLE_FILE_BYTES) {
          errors.push(`${label}: '${entry.name}' (${(sz / (1024 * 1024)).toFixed(1)} MB) exceeds 20 MB ceiling`);
        }
        if (entry.name.endsWith('.html')) {
          const html = fs.readFileSync(full, 'utf8');
          ROOT_REL_RE.lastIndex = 0;
          let m;
          while ((m = ROOT_REL_RE.exec(html)) !== null) {
            errors.push(`${label}: forbidden root-relative path '${m[1]}' in ${path.relative(dir, full)}`);
          }
        }
      }
    }
  }

  walk(dir);
  return { errors, fileCount, totalBytes };
}

function validateComponents() {
  const failures = [];
  const seenIds = new Set();
  let packCount = 0;
  let toolCount = 0;

  // 1. Effects Shelf check
  if (!fs.existsSync(path.join(effectsShelfRoot, 'index.html'))) {
    failures.push('effects-shelf: missing showcase/public/effects-shelf/index.html');
  }
  if (!fs.existsSync(componentsMetaPath)) {
    failures.push('effects-shelf: missing showcase/src/data/components-meta.json');
  } else {
    try {
      const meta = JSON.parse(fs.readFileSync(componentsMetaPath, 'utf8'));
      if (!meta.totalPieces || meta.totalPieces < 100) {
        failures.push('components-meta.json: invalid totalPieces');
      }
      if (!Array.isArray(meta.categories) || meta.categories.length === 0) {
        failures.push('components-meta.json: missing categories array');
      }
    } catch (err) {
      failures.push(`components-meta.json: JSON parse error: ${err.message}`);
    }
  }

  // 2. Standalone Component Packs
  if (fs.existsSync(packsRoot)) {
    const dirs = fs
      .readdirSync(packsRoot, { withFileTypes: true })
      .filter((e) => e.isDirectory() && !e.name.startsWith('.'))
      .sort((a, b) => a.name.localeCompare(b.name));

    for (const entry of dirs) {
      const slug = entry.name;
      const dir = path.join(packsRoot, slug);
      const label = `component-pack/${slug}`;
      if (!/^[a-z0-9-]+$/.test(slug)) {
        failures.push(`${label}: slug must be lowercase alphanumeric with hyphens`);
      }
      if (seenIds.has(`pack:${slug}`)) {
        failures.push(`${label}: duplicate pack slug`);
      }
      seenIds.add(`pack:${slug}`);

      if (!fs.existsSync(path.join(dir, 'index.html'))) {
        failures.push(`${label}: missing index.html`);
      }

      for (const metaFile of ['pack.json', 'index.json']) {
        const mf = path.join(dir, metaFile);
        if (fs.existsSync(mf)) {
          try {
            JSON.parse(fs.readFileSync(mf, 'utf8'));
          } catch (err) {
            failures.push(`${label}: invalid ${metaFile}: ${err.message}`);
          }
        }
      }

      const safety = scanDirSafety(dir, label);
      failures.push(...safety.errors);
      packCount++;
    }
  }

  // 3. SVG Studio + Dev Tools
  const toolEntries = [];
  if (fs.existsSync(svgStudioRoot)) {
    toolEntries.push({ slug: 'svg-studio', dir: svgStudioRoot });
  }
  if (fs.existsSync(devToolsRoot)) {
    for (const entry of fs.readdirSync(devToolsRoot, { withFileTypes: true })) {
      if (entry.isDirectory() && !entry.name.startsWith('.')) {
        toolEntries.push({ slug: entry.name, dir: path.join(devToolsRoot, entry.name) });
      }
    }
  }

  for (const { slug, dir } of toolEntries) {
    const label = `tool/${slug}`;
    if (!/^[a-z0-9-]+$/.test(slug)) {
      failures.push(`${label}: slug must be lowercase alphanumeric with hyphens`);
    }
    if (seenIds.has(`tool:${slug}`)) {
      failures.push(`${label}: duplicate tool slug`);
    }
    seenIds.add(`tool:${slug}`);

    if (!fs.existsSync(path.join(dir, 'index.html'))) {
      failures.push(`${label}: missing index.html`);
    }

    const toolJsonPath = path.join(dir, 'tool.json');
    if (fs.existsSync(toolJsonPath)) {
      try {
        const tj = JSON.parse(fs.readFileSync(toolJsonPath, 'utf8'));
        if (!tj.id || !tj.name) {
          failures.push(`${label}: tool.json requires 'id' and 'name'`);
        }
      } catch (err) {
        failures.push(`${label}: invalid tool.json: ${err.message}`);
      }
    }

    const safety = scanDirSafety(dir, label);
    failures.push(...safety.errors);
    toolCount++;
  }

  console.log('--- Portfolio Builder Component & Tool Validation ---');
  console.log(`  Effects Shelf: present`);
  console.log(`  Component Packs: ${packCount} validated`);
  console.log(`  SVG & Dev Tools: ${toolCount} validated`);
  console.log(`  Failures: ${failures.length}`);

  if (failures.length > 0) {
    for (const err of failures) {
      console.error(`  [FAIL] ${err}`);
    }
    return { ok: false, failures, packCount, toolCount };
  }

  console.log('SUCCESS: All components, packs, and tools passed validation.');
  return { ok: true, failures: [], packCount, toolCount };
}

if (require.main === module) {
  const res = validateComponents();
  if (!res.ok) process.exit(1);
}

module.exports = { validateComponents };

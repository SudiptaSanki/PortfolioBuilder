/**
 * build-registry.js
 * Centralized Template, Component Pack & Dev Tool Registry Compiler.
 * Single source of truth for discovery, metadata normalization, registration timestamps,
 * dynamic category metadata, featured reel selection, Showcase JSON payloads,
 * and Admin monitoring snapshot.
 *
 * Usage:
 *   node scripts/build-registry.js          # Compile & write all registry outputs
 *   node scripts/build-registry.js --check  # Verify committed registry matches repo (zero drift)
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');

const repoRoot = path.resolve(__dirname, '..');
const templatesRoot = path.join(repoRoot, 'templates');
const communityRoot = path.join(repoRoot, 'registry', 'community');
const rolesRegistryPath = path.join(repoRoot, 'registry', 'roles.json');
const featuredPath = path.join(repoRoot, 'registry', 'featured.json');
const timestampsPath = path.join(repoRoot, 'registry', 'timestamps.json');
const manifestDest = path.join(repoRoot, 'registry', 'manifest.json');
const similarityReportPath = path.join(repoRoot, 'registry', 'reports', 'similarity-report.json');
const aiUsagePath = path.join(repoRoot, 'registry', 'reports', 'ai-usage.json');

const publicRoot = path.join(repoRoot, 'showcase', 'public');
const packsRoot = path.join(publicRoot, 'component-packs');
const devToolsRoot = path.join(publicRoot, 'dev-tools');
const svgStudioRoot = path.join(publicRoot, 'svg-studio');
const componentsMetaPath = path.join(repoRoot, 'showcase', 'src', 'data', 'components-meta.json');
const lbStatusPath = path.join(repoRoot, 'showcase', 'src', 'data', 'load-balancer-status.json');

const catalogDest = path.join(repoRoot, 'showcase', 'src', 'data', 'templates.json');
const catalogStatsDest = path.join(repoRoot, 'showcase', 'src', 'data', 'catalog-stats.json');
const featuredTemplatesDest = path.join(repoRoot, 'showcase', 'src', 'data', 'featured-templates.json');
const compactCatalogDest = path.join(repoRoot, 'showcase', 'public', 'data', 'templates-catalog.json');
const componentsRegistryDest = path.join(repoRoot, 'showcase', 'src', 'data', 'components-registry.json');
const toolsRegistryDest = path.join(repoRoot, 'showcase', 'src', 'data', 'tools-registry.json');
const adminSnapshotDest = path.join(repoRoot, 'showcase', 'src', 'data', 'admin-snapshot.json');

const CATEGORY_ORDER_PREFERENCE = [
  'festival', 'technical', 'engineering', 'research', 'educator',
  'medical', 'wellness-sports', 'agriculture', 'transport-aviation', 'construction-trades',
  'creative', 'business', 'law-public', 'music', 'retail', 'services', 'startup', 'gaming',
];

const CATEGORY_FALLBACK_ACCENTS = {
  festival: '#f59e0b',
  technical: '#4ade80',
  engineering: '#38bdf8',
  research: '#60a5fa',
  educator: '#818cf8',
  medical: '#f87171',
  'wellness-sports': '#fb923c',
  agriculture: '#84cc16',
  'transport-aviation': '#22d3ee',
  'construction-trades': '#d97706',
  creative: '#f472b6',
  business: '#facc15',
  'law-public': '#94a3b8',
  music: '#c084fc',
  retail: '#fb7185',
  services: '#a78bfa',
  startup: '#2dd4bf',
  gaming: '#e879f9',
};

function readJsonSafe(filePath, fallback) {
  if (!fs.existsSync(filePath)) return fallback;
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return fallback;
  }
}

function findMetadataFiles(dir, fileList = []) {
  if (!fs.existsSync(dir)) return fileList;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (['node_modules', '.git', 'dist', 'out'].includes(entry.name)) continue;
      findMetadataFiles(fullPath, fileList);
    } else if (entry.isFile() && entry.name === 'template.json') {
      fileList.push(fullPath);
    }
  }
  return fileList;
}

function findCommunityManifests(dir, fileList = []) {
  if (!fs.existsSync(dir)) return fileList;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name.startsWith('_') || entry.name.startsWith('.')) continue;
      findCommunityManifests(fullPath, fileList);
    } else if (entry.isFile() && entry.name.endsWith('.json') && !entry.name.startsWith('_')) {
      fileList.push(fullPath);
    }
  }
  return fileList;
}

function normalizeHex(hex) {
  if (!hex || typeof hex !== 'string') return '';
  const m = hex.trim().match(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/);
  if (!m) return '';
  const raw = m[1];
  if (raw.length === 3) {
    return `#${raw[0]}${raw[0]}${raw[1]}${raw[1]}${raw[2]}${raw[2]}`.toLowerCase();
  }
  return `#${raw.toLowerCase()}`;
}

function hexLuminance(hex) {
  const norm = normalizeHex(hex);
  if (!norm) return 0.1;
  const r = parseInt(norm.slice(1, 3), 16) / 255;
  const g = parseInt(norm.slice(3, 5), 16) / 255;
  const b = parseInt(norm.slice(5, 7), 16) / 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function decodeHtmlEntities(str) {
  return String(str || '')
    .replace(/&amp;/g, '&')
    .replace(/&mdash;|&#8212;/g, ' - ')
    .replace(/&ndash;|&#8211;/g, '-')
    .replace(/&middot;/g, '·')
    .replace(/&rsquo;|&lsquo;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}

function normalizeDate(raw) {
  if (!raw || typeof raw !== 'string') return '';
  const m = raw.trim().match(/^(\d{4}-\d{2}-\d{2})/);
  return m ? m[1] : '';
}

function buildGitCreationDateMap() {
  const dateByFile = new Map();
  try {
    const out = execFileSync(
      'git',
      ['log', '--diff-filter=A', '--name-only', '--format=COMMIT:%cs', '--', 'templates', 'registry/community', 'showcase/public/component-packs', 'showcase/public/dev-tools', 'showcase/public/svg-studio'],
      { cwd: repoRoot, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }
    );
    let currentDate = '';
    for (const rawLine of out.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line) continue;
      if (line.startsWith('COMMIT:')) {
        currentDate = line.slice(7).trim();
      } else if (currentDate) {
        const norm = line.replace(/\\/g, '/');
        // git log walks newest -> oldest, so overwriting keeps the earliest commit date
        dateByFile.set(norm, currentDate);
      }
    }
  } catch {
    // Graceful fallback when running outside a full git clone (e.g. shallow archive)
  }
  return dateByFile;
}

function extractVisualMeta(templateDir, data) {
  const defaultAccent = CATEGORY_FALLBACK_ACCENTS[data.category] || '#6c7af7';
  let bg = normalizeHex(data.palette?.bg || '');
  let fg = normalizeHex(data.palette?.fg || '');
  let accent = normalizeHex(data.palette?.accent || '');
  let headline = data.headline || '';

  if (templateDir && fs.existsSync(templateDir)) {
    try {
      const idxPath = path.join(templateDir, 'index.html');
      const html = fs.existsSync(idxPath) ? fs.readFileSync(idxPath, 'utf8') : '';

      if (!bg) {
        const themeColorMatch =
          html.match(/<meta[^>]+name=["']theme-color["'][^>]+content=["'](#[0-9a-fA-F]{3,6})["']/i) ||
          html.match(/<meta[^>]+content=["'](#[0-9a-fA-F]{3,6})["'][^>]+name=["']theme-color["']/i);
        if (themeColorMatch) bg = normalizeHex(themeColorMatch[1]);
      }

      if (!headline) {
        const h1Match = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
        const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
        const h1Text = h1Match
          ? decodeHtmlEntities(h1Match[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim())
          : '';
        const titleText = titleMatch
          ? decodeHtmlEntities(titleMatch[1].replace(/\s+/g, ' ').trim())
          : '';

        if (h1Text && h1Text.length >= 6 && h1Text.length <= 85 && !/sr-only/i.test(h1Match[0])) {
          headline = h1Text;
        } else if (titleText) {
          headline = titleText.slice(0, 80);
        }
      }

      let cssText = '';
      for (const relCss of [
        'style.css',
        path.join('css', 'style.css'),
        path.join('css', 'styles.css'),
        path.join('css', 'main.css'),
        path.join('styles', 'base.css'),
        path.join('assets', 'css', 'main.css'),
        path.join('assets', 'css', 'base.css'),
        path.join('src', 'styles', 'main.css'),
      ]) {
        const cp = path.join(templateDir, relCss);
        if (fs.existsSync(cp)) {
          cssText += '\n' + fs.readFileSync(cp, 'utf8').slice(0, 6000);
        }
      }

      if (cssText) {
        if (!bg) {
          const bgMatch = cssText.match(/--(?:bg|paper|cream|ground|surface|bg-1|bg-primary|color-bg|canvas)\s*:\s*(#[0-9a-fA-F]{3,6})/i);
          if (bgMatch) bg = normalizeHex(bgMatch[1]);
        }
        if (!fg) {
          const fgMatch = cssText.match(/--(?:text|ink|fg|text-primary|color-text|ink-1)\s*:\s*(#[0-9a-fA-F]{3,6})/i);
          if (fgMatch) fg = normalizeHex(fgMatch[1]);
        }
        if (!accent) {
          const accMatch = cssText.match(/--(?:accent|acc|gold|brass|primary|highlight|brand|accent-1)\s*:\s*(#[0-9a-fA-F]{3,6})/i);
          if (accMatch) accent = normalizeHex(accMatch[1]);
        }
      }
    } catch {
      // Fallback cleanly to defaults
    }
  }

  bg = bg || '#131318';
  const isLight = hexLuminance(bg) > 0.45;
  if (!fg) {
    fg = isLight ? '#18181b' : '#f4f4f5';
  } else {
    const bgLum = hexLuminance(bg);
    const fgLum = hexLuminance(fg);
    if (Math.abs(bgLum - fgLum) < 0.25) {
      fg = isLight ? '#18181b' : '#f4f4f5';
    }
  }
  accent = accent || defaultAccent;

  return {
    palette: { bg, fg, accent },
    headline: headline || data.name || '',
  };
}

function discoverComponentPacks(timestampCache, gitDates, todayIso) {
  if (!fs.existsSync(packsRoot)) return [];
  const packs = [];
  const dirs = fs
    .readdirSync(packsRoot, { withFileTypes: true })
    .filter((e) => e.isDirectory() && !e.name.startsWith('.'))
    .sort((a, b) => a.name.localeCompare(b.name));

  for (const entry of dirs) {
    const slug = entry.name;
    const dir = path.join(packsRoot, slug);
    const indexHtmlPath = path.join(dir, 'index.html');
    if (!fs.existsSync(indexHtmlPath)) continue;

    const packJson = readJsonSafe(path.join(dir, 'pack.json'), null);
    const indexJson = readJsonSafe(path.join(dir, 'index.json'), null);
    const html = fs.readFileSync(indexHtmlPath, 'utf8');
    const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
    const descMatch = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i);

    const name =
      packJson?.name ||
      indexJson?.title ||
      indexJson?.name ||
      (titleMatch ? decodeHtmlEntities(titleMatch[1]).split(/\s[-–|]\s/)[0].trim() : slug);

    const stacks =
      packJson?.stacks ||
      indexJson?.stacks ||
      ['ES Modules', 'HTML + CSS + Vanilla JS'];

    let moduleCount =
      Number(packJson?.moduleCount) ||
      Number(indexJson?.count) ||
      (Array.isArray(indexJson?.components) ? indexJson.components.length : 0);

    if (!moduleCount) {
      const effectsDir = path.join(dir, 'src', 'effects');
      if (fs.existsSync(effectsDir)) {
        moduleCount = fs.readdirSync(effectsDir).filter((f) => f.endsWith('.js')).length;
      }
    }

    const isMultiStack = Array.isArray(stacks) && stacks.length >= 3;
    const kindLabel = `${isMultiStack ? 'Multi-stack' : 'ES modules'} · ${moduleCount} modules`;

    let detail = packJson?.description || '';
    if (!detail && indexJson?.components && Array.isArray(indexJson.components)) {
      const sampleNames = indexJson.components
        .slice(0, 6)
        .map((c) => c.name || c.title)
        .filter(Boolean);
      const stackText = stacks.join(', ');
      detail = sampleNames.length
        ? `Includes ${sampleNames.join(', ')} and more with ${stackText} exports.`
        : `${moduleCount} standalone components with ${stackText} exports.`;
    }
    if (!detail && descMatch) {
      detail = decodeHtmlEntities(descMatch[1]).trim();
    }
    if (!detail) {
      detail = `${moduleCount} standalone interactive UI modules ready to preview and copy.`;
    }

    const gitRel = `showcase/public/component-packs/${slug}/index.html`;
    const tsKey = `pack:${slug}`;
    const registeredAt =
      normalizeDate(packJson?.registeredAt || indexJson?.built) ||
      timestampCache[tsKey] ||
      gitDates.get(gitRel) ||
      todayIso;
    timestampCache[tsKey] = registeredAt;

    packs.push({
      id: slug,
      name,
      kind: isMultiStack ? 'multi-stack' : 'es-modules',
      kindLabel,
      moduleCount,
      stacks,
      href: `/component-packs/${slug}/index.html`,
      sourcePath: `showcase/public/component-packs/${slug}`,
      detail,
      tags: Array.isArray(packJson?.tags) ? packJson.tags : [isMultiStack ? 'multi-stack' : 'es-modules'],
      registeredAt,
    });
  }

  // Deterministic ordering: newest first, then higher module count, then alphabetical
  packs.sort(
    (a, b) =>
      b.registeredAt.localeCompare(a.registeredAt) ||
      b.moduleCount - a.moduleCount ||
      a.name.localeCompare(b.name)
  );
  return packs;
}

function discoverStudioTools(timestampCache, gitDates, todayIso) {
  const candidates = [];
  if (fs.existsSync(path.join(svgStudioRoot, 'index.html'))) {
    candidates.push({ slug: 'svg-studio', dir: svgStudioRoot, rel: 'showcase/public/svg-studio', defaultUrl: '/svg-studio/index.html', defaultKind: 'svg' });
  }
  if (fs.existsSync(devToolsRoot)) {
    for (const entry of fs.readdirSync(devToolsRoot, { withFileTypes: true })) {
      if (!entry.isDirectory() || entry.name.startsWith('.')) continue;
      const dir = path.join(devToolsRoot, entry.name);
      if (fs.existsSync(path.join(dir, 'index.html'))) {
        candidates.push({
          slug: entry.name,
          dir,
          rel: `showcase/public/dev-tools/${entry.name}`,
          defaultUrl: `/dev-tools/${entry.name}/index.html`,
          defaultKind: 'dev-tool',
        });
      }
    }
  }

  const tools = candidates.map((c, idx) => {
    const tj = readJsonSafe(path.join(c.dir, 'tool.json'), {});
    const html = fs.readFileSync(path.join(c.dir, 'index.html'), 'utf8');
    const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
    const descMatch = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i);
    const id = tj.id || c.slug;
    const tsKey = `tool:${id}`;
    const registeredAt =
      normalizeDate(tj.registeredAt || tj.createdAt) ||
      timestampCache[tsKey] ||
      gitDates.get(`${c.rel}/index.html`) ||
      todayIso;
    timestampCache[tsKey] = registeredAt;

    return {
      id,
      name: tj.name || (titleMatch ? decodeHtmlEntities(titleMatch[1]).split(/\s[-–|]\s/)[0].trim() : c.slug),
      subtitle: tj.subtitle || 'Standalone interactive browser utility',
      description:
        tj.description ||
        (descMatch ? decodeHtmlEntities(descMatch[1]).trim() : 'Self-contained browser developer tool with zero runtime dependencies.'),
      url: tj.url || c.defaultUrl,
      sourcePath: tj.sourcePath || c.rel,
      sourceUrl: `https://github.com/SudiptaSanki/PortfolioBuilder/tree/main/${tj.sourcePath || c.rel}`,
      specs: Array.isArray(tj.specs) && tj.specs.length > 0 ? tj.specs : ['Zero build step', 'Standalone'],
      kind: tj.kind || c.defaultKind,
      icon: tj.icon || (c.defaultKind === 'svg' ? 'shapes' : 'sparkles'),
      order: typeof tj.order === 'number' ? tj.order : 100 + idx,
      registeredAt,
    };
  });

  tools.sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));
  return tools;
}

function toCompactEntry(entry) {
  const compact = {
    id: entry.id,
    name: entry.name,
    role: entry.role,
    category: entry.category,
    stack: entry.stack,
    theme: entry.theme,
    tags: entry.tags,
    path: entry.path,
    headline: entry.headline,
    palette: entry.palette,
    registeredAt: entry.registeredAt,
  };

  if (entry.roleSlug) compact.roleSlug = entry.roleSlug;
  if (entry.subCategory) compact.subCategory = entry.subCategory;
  if (entry.subCategoryLabel) compact.subCategoryLabel = entry.subCategoryLabel;
  if (Array.isArray(entry.aliases) && entry.aliases.length > 0) compact.aliases = entry.aliases;
  if (Array.isArray(entry.libraries) && entry.libraries.length > 0) compact.libraries = entry.libraries;
  if (entry.description) compact.description = entry.description;
  if (entry.source) compact.source = entry.source;

  const contrib = entry.contributor || {};
  if ((contrib.name && contrib.name !== 'PortfolioBuilder Core') || contrib.github || contrib.url) {
    const c = {};
    if (contrib.name && contrib.name !== 'PortfolioBuilder Core') c.name = contrib.name;
    if (contrib.github) c.github = contrib.github;
    if (contrib.url) c.url = contrib.url;
    compact.contributor = c;
  }

  const dep = entry.deployment || {};
  const cleanPath = String(entry.path || '').replace(/\\/g, '/').replace(/^\/+/, '').replace(/\/index\.html$/, '');
  const htmlRel = cleanPath.includes('/static/html/') ? cleanPath.split('/static/html/')[1] : '';
  const expectedDefaultLive = htmlRel
    ? `https://sudiptasanki.github.io/PortfolioBuilder/${htmlRel}/index.html`
    : '';
  const matchesCoreGithubDefaults =
    dep.provider === 'github-pages' &&
    dep.type === 'shared-static' &&
    dep.shard === 'github-pages-01' &&
    dep.managedBy === 'core' &&
    dep.status === 'active' &&
    dep.embeddable !== false &&
    Boolean(htmlRel) &&
    dep.liveUrl === expectedDefaultLive;

  if (!matchesCoreGithubDefaults) {
    const compactDep = {};
    if (dep.provider && dep.provider !== 'github-pages') compactDep.provider = dep.provider;
    if (dep.type && dep.type !== 'shared-static') compactDep.type = dep.type;
    if (dep.shard && dep.shard !== 'default') compactDep.shard = dep.shard;
    if (dep.managedBy && dep.managedBy !== 'core') compactDep.managedBy = dep.managedBy;
    if (dep.status && dep.status !== 'active') compactDep.status = dep.status;
    if (dep.embeddable === false) compactDep.embeddable = false;
    if (dep.baseUrl) compactDep.baseUrl = dep.baseUrl;
    if (dep.path) compactDep.path = dep.path;
    if (dep.liveUrl) compactDep.liveUrl = dep.liveUrl;
    if (Object.keys(compactDep).length > 0) compact.deployment = compactDep;
  }

  return compact;
}

function buildRegistry({ checkOnly = false, quiet = false } = {}) {
  const fullRegistry = readJsonSafe(rolesRegistryPath, { categories: {}, roles: {} });
  const categoriesRegistry = fullRegistry.categories || {};
  const rolesRegistry = fullRegistry.roles || {};
  const featuredDoc = readJsonSafe(featuredPath, { reelIds: [] });
  const featuredReelIds = Array.isArray(featuredDoc.reelIds) ? featuredDoc.reelIds : [];
  const timestampCache = readJsonSafe(timestampsPath, {});
  const componentsMeta = readJsonSafe(componentsMetaPath, {
    totalPieces: 0,
    curatedPieces: 0,
    familyCount: 0,
    categoryCount: 0,
    paletteCount: 0,
    symbolCount: 0,
    motionCount: 0,
    exportFormats: [],
    categories: [],
  });
  const lbStatus = readJsonSafe(lbStatusPath, null);
  const simReport = readJsonSafe(similarityReportPath, null);
  const aiUsage = readJsonSafe(aiUsagePath, null);

  const metadataFiles = findMetadataFiles(templatesRoot);
  const communityFiles = findCommunityManifests(communityRoot);
  if (metadataFiles.length === 0) {
    throw new Error('No template.json files found under templates/. Aborting.');
  }

  const todayIso = new Date().toISOString().slice(0, 10);
  // Only scan git history if any item is missing from timestamps.json
  let gitDates = null;
  const ensureGitDates = () => {
    if (!gitDates) gitDates = buildGitCreationDateMap();
    return gitDates;
  };

  function compileEntry(data, templateDir, relPath, isManifestOnly) {
    const pathParts = relPath.split('/');
    const roleSlug = data.roleSlug || (isManifestOnly ? '' : pathParts[4]) || '';
    const regRole = rolesRegistry[roleSlug];
    const subCat = data.subCategory || regRole?.subCategory || '';
    const subCategoryLabel = categoriesRegistry[data.category]?.subCategories?.[subCat] || '';

    const dep = data.deployment || {};
    const isCommunity =
      isManifestOnly ||
      dep.type === 'contributor-hosted' ||
      dep.managedBy === 'contributor' ||
      dep.shard === 'contributor-external';

    const baseTags = Array.isArray(data.tags) ? data.tags : [];
    const defaultTags = regRole && Array.isArray(regRole.defaultTags) ? regRole.defaultTags : [];
    const extraTags = isCommunity ? ['community'] : [];
    const mergedTags = Array.from(new Set([...baseTags, ...defaultTags, ...extraTags]));

    const { palette, headline } = extractVisualMeta(templateDir, data);

    const stackDefault =
      data.framework === 'html'
        ? 'HTML/CSS/JS'
        : data.framework === 'nextjs'
          ? 'Next.js'
          : data.framework === 'react'
            ? 'React'
            : data.framework === 'vue'
              ? 'Vue'
              : data.framework || 'HTML/CSS/JS';

    const tsKey = `tpl:${data.id}`;
    const gitLookupPath = isManifestOnly ? relPath : `${relPath}/template.json`;
    let registeredAt =
      normalizeDate(data.registeredAt || data.createdAt || data.dateAdded) ||
      timestampCache[tsKey] ||
      '';
    if (!registeredAt) {
      registeredAt = ensureGitDates().get(gitLookupPath) || todayIso;
    }
    timestampCache[tsKey] = registeredAt;

    const entry = {
      id: data.id,
      name: data.name,
      role: data.role || regRole?.label || '',
      roleSlug,
      category: data.category,
      subcategory: data.subcategory || subCat,
      subCategory: subCat,
      subCategoryLabel,
      aliases: regRole && Array.isArray(regRole.aliases) ? regRole.aliases : [],
      stack: data.stack || stackDefault,
      libraries: Array.isArray(data.libraries) ? data.libraries : [],
      theme: data.theme || 'Editorial Theme',
      tags: mergedTags,
      path: relPath,
      headline,
      palette,
      description: data.description || '',
      registeredAt,
      platform: dep.provider || 'github-pages',
      framework: data.framework || 'html',
      rendering: data.rendering || 'static',
      customization: {
        enabled: Boolean(data.customization && data.customization.enabled === true),
      },
      deployment: {
        provider: dep.provider || 'github-pages',
        type: dep.type || (isCommunity ? 'contributor-hosted' : 'shared-static'),
        shard: dep.shard || (isCommunity ? 'contributor-external' : 'default'),
        managedBy: dep.managedBy || (isCommunity ? 'contributor' : 'core'),
        status: dep.status || 'active',
        embeddable: dep.embeddable !== false,
        baseUrl: dep.baseUrl || '',
        path: dep.path || '',
        liveUrl: dep.liveUrl || '',
      },
      contributor: {
        name: data.contributor?.name || 'PortfolioBuilder Core',
        github: data.contributor?.github || '',
        url: data.contributor?.url || '',
      },
    };

    if (data.source?.repository) entry.source = { repository: data.source.repository };
    if (data.license) entry.license = data.license;
    return entry;
  }

  const seenIds = new Set();
  const compiledTemplates = [];
  const errors = [];

  for (const filePath of metadataFiles) {
    try {
      const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      if (!data.id) { errors.push(`Missing 'id' in ${filePath}`); continue; }
      if (seenIds.has(data.id)) { errors.push(`Duplicate template ID '${data.id}' in ${filePath}`); continue; }
      seenIds.add(data.id);
      if (!data.name) errors.push(`Missing 'name' in ${filePath}`);
      if (!data.category) errors.push(`Missing 'category' in ${filePath}`);

      const templateDir = path.dirname(filePath);
      const relPath = (data.source?.path || path.relative(repoRoot, templateDir)).replace(/\\/g, '/');
      compiledTemplates.push(compileEntry(data, templateDir, relPath, false));
    } catch (err) {
      errors.push(`Failed to parse ${filePath}: ${err.message}`);
    }
  }

  for (const filePath of communityFiles) {
    try {
      const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      if (!data.id) { errors.push(`Missing 'id' in ${filePath}`); continue; }
      if (seenIds.has(data.id)) { errors.push(`Duplicate template ID '${data.id}' in ${filePath}`); continue; }
      seenIds.add(data.id);
      if (!data.name) errors.push(`Missing 'name' in ${filePath}`);
      if (!data.category) errors.push(`Missing 'category' in ${filePath}`);

      const relPath = path.relative(repoRoot, filePath).replace(/\\/g, '/');
      compiledTemplates.push(compileEntry(data, null, relPath, true));
    } catch (err) {
      errors.push(`Failed to parse ${filePath}: ${err.message}`);
    }
  }

  if (errors.length > 0) {
    throw new Error(`Registry compilation errors (${errors.length}):\n  - ${errors.join('\n  - ')}`);
  }

  compiledTemplates.sort((a, b) => {
    if (a.category !== b.category) return a.category.localeCompare(b.category);
    return a.id.localeCompare(b.id);
  });

  // Discover Packs & Studio Tools
  const componentPacks = discoverComponentPacks(timestampCache, ensureGitDates(), todayIso);
  const studioTools = discoverStudioTools(timestampCache, ensureGitDates(), todayIso);
  const packModuleCount = componentPacks.reduce((s, p) => s + (p.moduleCount || 0), 0);

  // Compute dynamic categoriesMeta directly from registry/roles.json + active templates
  const catCounts = new Map();
  const collectionTagSet = new Set(['flagship', 'new-wave', 'core', 'community', 'festival', 'collection', 'genre-lab']);
  const presentTags = new Set();
  const genreMap = {};
  const stackMap = {};
  const platformMap = {};
  const stackPlatformMap = {};
  const contributorMap = new Map();

  let latestDate = '2000-01-01';
  for (const t of compiledTemplates) {
    if (t.registeredAt > latestDate) latestDate = t.registeredAt;
    catCounts.set(t.category, (catCounts.get(t.category) || 0) + 1);
    for (const tag of t.tags || []) {
      if (collectionTagSet.has(tag)) presentTags.add(tag);
    }

    const parts = (t.path || '').split('/');
    const stack = t.framework || (parts[0] === 'templates' ? parts[2] : parts[1]) || 'unknown';
    const platform = t.deployment?.provider || t.platform || 'unknown';
    const genre = t.category || parts[3] || 'unknown';

    if (!genreMap[genre]) genreMap[genre] = {};
    genreMap[genre][stack] = (genreMap[genre][stack] || 0) + 1;
    stackMap[stack] = (stackMap[stack] || 0) + 1;
    platformMap[platform] = (platformMap[platform] || 0) + 1;
    const combo = `${stack}/${platform}`;
    stackPlatformMap[combo] = (stackPlatformMap[combo] || 0) + 1;

    const cKey = t.contributor?.github || t.contributor?.name || 'PortfolioBuilder Core';
    const cur = contributorMap.get(cKey) || {
      handle: t.contributor?.github || '',
      name: t.contributor?.name || cKey,
      count: 0,
      latestAt: '2000-01-01',
    };
    cur.count += 1;
    if (t.registeredAt > cur.latestAt) cur.latestAt = t.registeredAt;
    contributorMap.set(cKey, cur);
  }

  // Recent cutoff = 7 days prior to latest registration date (highlights newest release wave)
  const latestMs = Date.parse(latestDate) || Date.now();
  const recentCutoffIso = new Date(latestMs - 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const recentTemplates = [...compiledTemplates]
    .sort((a, b) => b.registeredAt.localeCompare(a.registeredAt) || a.name.localeCompare(b.name));
  const recentCount = compiledTemplates.filter((t) => t.registeredAt >= recentCutoffIso).length;

  const allCategoryIds = Array.from(new Set([...Object.keys(categoriesRegistry), ...catCounts.keys()]));
  allCategoryIds.sort((a, b) => {
    const ai = CATEGORY_ORDER_PREFERENCE.indexOf(a);
    const bi = CATEGORY_ORDER_PREFERENCE.indexOf(b);
    if (ai !== -1 && bi !== -1) return ai - bi;
    if (ai !== -1) return -1;
    if (bi !== -1) return 1;
    return a.localeCompare(b);
  });

  const categoriesMeta = allCategoryIds
    .filter((id) => (catCounts.get(id) || 0) > 0)
    .map((id) => ({
      id,
      label: categoriesRegistry[id]?.label || id.replace(/-/g, ' '),
      color: categoriesRegistry[id]?.color || CATEGORY_FALLBACK_ACCENTS[id] || '#a1a1aa',
      count: catCounts.get(id) || 0,
    }));

  const genreRows = Object.entries(genreMap).map(([genre, stacks]) => ({
    genre,
    html: stacks.html || 0,
    react: stacks.react || 0,
    vue: stacks.vue || 0,
    nextjs: stacks.nextjs || 0,
    total: Object.values(stacks).reduce((a, b) => a + b, 0),
  }));

  // Deterministic checksum across content (excludes volatile wall-clock timestamp)
  const checksumInput = JSON.stringify({
    templates: compiledTemplates.map((t) => [t.id, t.category, t.roleSlug, t.path, t.registeredAt, t.deployment.provider, t.deployment.status]),
    packs: componentPacks.map((p) => [p.id, p.moduleCount, p.registeredAt]),
    tools: studioTools.map((t) => [t.id, t.url, t.registeredAt]),
    featuredReelIds,
  });
  const checksum = crypto.createHash('sha256').update(checksumInput).digest('hex').slice(0, 16);

  const catalogStats = {
    templateCount: compiledTemplates.length,
    industryCount: categoriesMeta.length,
    recentCount,
    recentCutoffDate: recentCutoffIso,
    latestRegisteredAt: latestDate,
    packCount: componentPacks.length,
    packModuleCount,
    toolCount: studioTools.length,
    categories: categoriesMeta.map((c) => c.id),
    categoriesMeta,
    featuredReelIds,
    presentTags: Array.from(presentTags).sort(),
    genreRows,
    stackMap,
    platformMap,
    stackPlatformMap,
    checksum,
  };

  // Build featured-templates.json (reel + top 24 featured)
  const byId = new Map(compiledTemplates.map((t) => [t.id, t]));
  const featuredPicked = [];
  const featuredSeen = new Set();
  for (const id of featuredReelIds) {
    const found = byId.get(id);
    if (found && !featuredSeen.has(found.id)) {
      featuredPicked.push(found);
      featuredSeen.add(found.id);
    }
  }
  const defaultSorted = [...compiledTemplates].sort((a, b) => {
    const aFlag = (a.tags || []).includes('flagship') ? 0 : 1;
    const bFlag = (b.tags || []).includes('flagship') ? 0 : 1;
    if (aFlag !== bFlag) return aFlag - bFlag;
    const aNew = (a.tags || []).includes('new-wave') ? 0 : 1;
    const bNew = (b.tags || []).includes('new-wave') ? 0 : 1;
    if (aNew !== bNew) return aNew - bNew;
    return (a.name || '').localeCompare(b.name || '');
  });
  let addedGrid = 0;
  for (const t of defaultSorted) {
    if (featuredSeen.has(t.id)) {
      addedGrid++;
      continue;
    }
    if (addedGrid < 24) {
      featuredPicked.push(t);
      featuredSeen.add(t.id);
      addedGrid++;
    } else {
      break;
    }
  }
  const featuredCompact = featuredPicked.map(toCompactEntry);
  const compactTemplates = compiledTemplates.map(toCompactEntry);

  const componentsRegistry = {
    checksum,
    effectsShelf: {
      totalPieces: componentsMeta.totalPieces || 0,
      curatedPieces: componentsMeta.curatedPieces || 0,
      familyCount: componentsMeta.familyCount || 0,
      categoryCount: componentsMeta.categoryCount || 0,
      paletteCount: componentsMeta.paletteCount || 0,
      symbolCount: componentsMeta.symbolCount || 0,
      motionCount: componentsMeta.motionCount || 0,
      exportFormats: componentsMeta.exportFormats || [],
    },
    packCount: componentPacks.length,
    packModuleCount,
    packs: componentPacks,
  };

  const toolsRegistry = {
    checksum,
    count: studioTools.length,
    tools: studioTools,
  };

  const manifest = {
    $schema: 'https://portfoliobuilders.dev/schemas/registry-manifest-v1.json',
    version: '1.0.0',
    checksum,
    latestRegisteredAt: latestDate,
    counts: {
      templates: compiledTemplates.length,
      communityTemplates: compiledTemplates.filter((t) => t.deployment?.managedBy === 'contributor').length,
      industries: categoriesMeta.length,
      effectsShelfPieces: componentsMeta.totalPieces || 0,
      componentPacks: componentPacks.length,
      componentPackModules: packModuleCount,
      studioTools: studioTools.length,
    },
    featuredReelIds,
    categories: categoriesMeta,
    componentPacks: componentPacks.map(({ id, name, kind, moduleCount, stacks, href, registeredAt }) => ({
      id, name, kind, moduleCount, stacks, href, registeredAt,
    })),
    tools: studioTools.map(({ id, name, kind, url, registeredAt }) => ({
      id, name, kind, url, registeredAt,
    })),
    templates: compiledTemplates.map((t) => ({
      id: t.id,
      name: t.name,
      category: t.category,
      role: t.role,
      roleSlug: t.roleSlug,
      stack: t.stack,
      provider: t.deployment.provider,
      status: t.deployment.status,
      registeredAt: t.registeredAt,
      contributor: t.contributor.github || t.contributor.name,
      path: t.path,
    })),
  };

  // Precompiled Admin & Monitoring Dashboard Snapshot
  const shardAlerts = (lbStatus?.shards || [])
    .filter((s) => s.activationState === 'live' && (s.current?.utilizationPct >= 80 || s.current?.templates >= s.capacity))
    .map((s) => ({
      shardId: s.id,
      name: s.name,
      templates: s.current.templates,
      capacity: s.capacity,
      sizeMB: s.current.sizeMB,
      softMaxMB: s.softMaxMB,
      utilizationPct: s.current.utilizationPct,
    }));

  const brokenTemplates = compiledTemplates
    .filter((t) => t.deployment?.status && t.deployment.status !== 'active')
    .map((t) => ({
      id: t.id,
      name: t.name,
      status: t.deployment.status,
      provider: t.deployment.provider,
      contributor: t.contributor?.github || t.contributor?.name || 'core',
    }));

  const adminSnapshot = {
    checksum,
    latestRegisteredAt: latestDate,
    counts: manifest.counts,
    recentCutoffDate: recentCutoffIso,
    recentTemplates: recentTemplates.slice(0, 15).map((t) => ({
      id: t.id,
      name: t.name,
      category: t.category,
      role: t.role,
      stack: t.stack,
      provider: t.deployment.provider,
      registeredAt: t.registeredAt,
      contributor: t.contributor?.github || t.contributor?.name || 'PortfolioBuilder Core',
      liveUrl: t.deployment.liveUrl,
    })),
    recentPacks: componentPacks.slice(0, 8).map((p) => ({
      id: p.id,
      name: p.name,
      moduleCount: p.moduleCount,
      kind: p.kind,
      registeredAt: p.registeredAt,
      href: p.href,
    })),
    contributors: Array.from(contributorMap.values())
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
      .slice(0, 20),
    shardAlerts,
    brokenTemplates,
    similaritySummary: simReport
      ? {
          generatedAt: simReport.generatedAt || '',
          mode: simReport.mode || 'deterministic',
          scannedItems: simReport.scannedItems || 0,
          exactDuplicates: simReport.summary?.exactDuplicates || 0,
          nearDuplicates: simReport.summary?.nearDuplicates || 0,
          validVariations: simReport.summary?.validVariations || 0,
          pendingReview: simReport.summary?.pendingReview || 0,
          candidates: (simReport.candidates || []).slice(0, 40),
        }
      : {
          generatedAt: '',
          mode: 'not-run',
          scannedItems: 0,
          exactDuplicates: 0,
          nearDuplicates: 0,
          validVariations: 0,
          pendingReview: 0,
          candidates: [],
        },
    aiUsage: aiUsage || { totalCalls: 0, cacheHits: 0, totalTokens: 0, providerStats: {} },
  };

  if (checkOnly) {
    const existingManifest = readJsonSafe(manifestDest, null);
    const existingStats = readJsonSafe(catalogStatsDest, null);
    const drift = [];
    if (!existingManifest || existingManifest.checksum !== checksum) {
      drift.push(`registry/manifest.json checksum drift (expected ${checksum}, got ${existingManifest?.checksum || 'missing'})`);
    }
    if (!existingStats || existingStats.checksum !== checksum) {
      drift.push(`showcase/src/data/catalog-stats.json checksum drift (expected ${checksum}, got ${existingStats?.checksum || 'missing'})`);
    }
    if (!fs.existsSync(componentsRegistryDest)) drift.push('Missing showcase/src/data/components-registry.json');
    if (!fs.existsSync(toolsRegistryDest)) drift.push('Missing showcase/src/data/tools-registry.json');
    if (!fs.existsSync(adminSnapshotDest)) drift.push('Missing showcase/src/data/admin-snapshot.json');
    if (drift.length > 0) {
      if (!quiet) {
        console.error('Registry drift detected! Run `npm run registry:build` to sync:');
        drift.forEach((d) => console.error(`  - ${d}`));
      }
      return { ok: false, drift, checksum };
    }
    if (!quiet) {
      console.log(`Registry check PASSED (checksum=${checksum}, ${compiledTemplates.length} templates, ${componentPacks.length} packs, ${studioTools.length} tools).`);
    }
    return { ok: true, drift: [], checksum };
  }

  // Sort timestamps deterministically before writing
  const sortedTimestamps = Object.fromEntries(
    Object.keys(timestampCache)
      .sort()
      .map((k) => [k, timestampCache[k]])
  );

  // Sync packCount / packModuleCount into components-meta.json cleanly
  if (fs.existsSync(componentsMetaPath)) {
    const updatedMeta = { ...componentsMeta, packCount: componentPacks.length, packModuleCount };
    fs.writeFileSync(componentsMetaPath, JSON.stringify(updatedMeta, null, 2) + '\n', 'utf8');
  }

  const outputs = [
    [timestampsPath, JSON.stringify(sortedTimestamps, null, 2) + '\n'],
    [manifestDest, JSON.stringify(manifest, null, 2) + '\n'],
    [catalogDest, JSON.stringify(compiledTemplates, null, 2) + '\n'],
    [catalogStatsDest, JSON.stringify(catalogStats, null, 2) + '\n'],
    [featuredTemplatesDest, JSON.stringify(featuredCompact) + '\n'],
    [compactCatalogDest, JSON.stringify(compactTemplates)],
    [componentsRegistryDest, JSON.stringify(componentsRegistry, null, 2) + '\n'],
    [toolsRegistryDest, JSON.stringify(toolsRegistry, null, 2) + '\n'],
    [adminSnapshotDest, JSON.stringify(adminSnapshot, null, 2) + '\n'],
  ];

  for (const [outFile, content] of outputs) {
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, content, 'utf8');
  }

  if (!quiet) {
    console.log(
      `Built centralized registry (checksum=${checksum}): ${compiledTemplates.length} templates, ` +
      `${componentPacks.length} packs (${packModuleCount} modules), ${studioTools.length} tools, ` +
      `${categoriesMeta.length} industries, ${recentCount} recent.`
    );
    console.log(
      `Artifacts: manifest.json (${(fs.statSync(manifestDest).size / 1024).toFixed(1)} KB), ` +
      `catalog-stats.json (${(fs.statSync(catalogStatsDest).size / 1024).toFixed(1)} KB), ` +
      `templates-catalog.json (${(fs.statSync(compactCatalogDest).size / 1024).toFixed(1)} KB).`
    );
  }

  return { ok: true, checksum, counts: manifest.counts };
}

if (require.main === module) {
  const checkOnly = process.argv.includes('--check');
  const res = buildRegistry({ checkOnly });
  if (!res.ok) process.exit(1);
}

module.exports = { buildRegistry, toCompactEntry };

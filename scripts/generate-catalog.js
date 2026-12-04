/**
 * generate-catalog.js
 * Single Source of Truth compiler.
 * Scans all template.json files under templates/ (Core + Track 1 Community)
 * AND manifest-only entries under registry/community/<handle>/<slug>.json (Track 2 Community),
 * enriches them with canonical aliases, sub-category labels, tags, visual palettes,
 * embeddability, and contributor attribution, and compiles showcase/src/data/templates.json.
 */

const fs = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '..');
const templatesRoot = path.join(repoRoot, 'templates');
const communityRoot = path.join(repoRoot, 'registry', 'community');
const rolesRegistryPath = path.join(repoRoot, 'registry', 'roles.json');
const catalogDest = path.join(repoRoot, 'showcase', 'src', 'data', 'templates.json');
const catalogStatsDest = path.join(repoRoot, 'showcase', 'src', 'data', 'catalog-stats.json');
const featuredTemplatesDest = path.join(repoRoot, 'showcase', 'src', 'data', 'featured-templates.json');
const compactCatalogDest = path.join(repoRoot, 'showcase', 'public', 'data', 'templates-catalog.json');

const FEATURED_REEL_IDS = [
  'vektor-telemetry-infrastructure',
  'kora-analog-darkroom-studio',
  'solenne-alabaster-interiors',
  'aether-reach-3d-world',
  'prism-webgl-product-studio',
  'alder-aerial-flight-corridor',
  'obsidian-kinetic-motion-studio',
  'sato-16mm-film-director',
  'holt-industrial-spatial-studio',
  'meridian-interaction-spring-lab'
];

const fullRegistry = fs.existsSync(rolesRegistryPath)
  ? JSON.parse(fs.readFileSync(rolesRegistryPath, 'utf8'))
  : { categories: {}, roles: {} };

const categoriesRegistry = fullRegistry.categories || {};
const rolesRegistry = fullRegistry.roles || {};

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
  gaming: '#e879f9'
};

function findMetadataFiles(dir, fileList = []) {
  if (!fs.existsSync(dir)) return fileList;
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (['node_modules', '.git', 'dist', 'out'].includes(entry.name)) {
        continue;
      }
      findMetadataFiles(fullPath, fileList);
    } else if (entry.isFile() && entry.name === 'template.json') {
      fileList.push(fullPath);
    }
  }

  return fileList;
}

function findCommunityManifests(dir, fileList = []) {
  if (!fs.existsSync(dir)) return fileList;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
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
    .replace(/&mdash;|&#8212;/g, '—')
    .replace(/&ndash;|&#8211;/g, '–')
    .replace(/&middot;/g, '·')
    .replace(/&rsquo;|&lsquo;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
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
        const themeColorMatch = html.match(/<meta[^>]+name=["']theme-color["'][^>]+content=["'](#[0-9a-fA-F]{3,6})["']/i)
          || html.match(/<meta[^>]+content=["'](#[0-9a-fA-F]{3,6})["'][^>]+name=["']theme-color["']/i);
        if (themeColorMatch) {
          bg = normalizeHex(themeColorMatch[1]);
        }
      }

      if (!headline) {
        const h1Match = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
        const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
        const h1Text = h1Match ? decodeHtmlEntities(h1Match[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()) : '';
        const titleText = titleMatch ? decodeHtmlEntities(titleMatch[1].replace(/\s+/g, ' ').trim()) : '';

        if (h1Text && h1Text.length >= 6 && h1Text.length <= 85 && !/sr-only/i.test(h1Match[0])) {
          headline = h1Text;
        } else if (titleText) {
          headline = titleText.slice(0, 80);
        }
      }

      let cssText = '';
      for (const relCss of ['style.css', path.join('css', 'style.css'), path.join('css', 'styles.css'), path.join('css', 'main.css'), path.join('styles', 'base.css'), path.join('assets', 'css', 'main.css'), path.join('src', 'styles', 'main.css')]) {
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
    headline: headline || data.name || ''
  };
}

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
    platform: dep.provider || 'github-pages',
    framework: data.framework || 'html',
    rendering: data.rendering || 'static',
    customization: {
      enabled: Boolean(data.customization && data.customization.enabled === true)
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
      liveUrl: dep.liveUrl || ''
    },
    contributor: {
      name: data.contributor?.name || 'PortfolioBuilder Core',
      github: data.contributor?.github || '',
      url: data.contributor?.url || ''
    }
  };

  if (data.source?.repository) {
    entry.source = { repository: data.source.repository };
  }
  if (data.license) {
    entry.license = data.license;
  }

  return entry;
}

console.log(`Scanning for template.json files under: ${templatesRoot}`);
const metadataFiles = findMetadataFiles(templatesRoot);
const communityFiles = findCommunityManifests(communityRoot);
console.log(`Discovered ${metadataFiles.length} template.json files and ${communityFiles.length} community manifest(s).`);

if (metadataFiles.length === 0) {
  console.error('No template.json files found! Aborting catalog compilation.');
  process.exit(1);
}

const seenIds = new Set();
const compiledTemplates = [];
const errors = [];

for (const filePath of metadataFiles) {
  try {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    if (!data.id) { errors.push(`Missing 'id' in ${filePath}`); continue; }
    if (seenIds.has(data.id)) { errors.push(`Duplicate template ID '${data.id}' found in ${filePath}`); continue; }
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
    if (seenIds.has(data.id)) { errors.push(`Duplicate template ID '${data.id}' found in ${filePath}`); continue; }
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
  console.error(`\nValidation Errors Encountered (${errors.length}):`);
  errors.forEach((e) => console.error(`  - ${e}`));
  process.exit(1);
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
  };

  if (entry.roleSlug) compact.roleSlug = entry.roleSlug;
  if (entry.subCategory) compact.subCategory = entry.subCategory;
  if (entry.subCategoryLabel) compact.subCategoryLabel = entry.subCategoryLabel;
  if (Array.isArray(entry.aliases) && entry.aliases.length > 0) compact.aliases = entry.aliases;
  if (Array.isArray(entry.libraries) && entry.libraries.length > 0) compact.libraries = entry.libraries;
  if (entry.description) compact.description = entry.description;
  if (entry.source) compact.source = entry.source;

  const contrib = entry.contributor || {};
  if (
    (contrib.name && contrib.name !== 'PortfolioBuilder Core') ||
    contrib.github ||
    contrib.url
  ) {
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

function buildCatalogStats(templates) {
  const categories = new Set();
  const collectionTagSet = new Set(['flagship', 'new-wave', 'core', 'community', 'festival', 'collection', 'genre-lab']);
  const presentTags = new Set();
  const genreMap = {};
  const stackMap = {};
  const platformMap = {};
  const stackPlatformMap = {};

  for (const t of templates) {
    if (t.category) categories.add(t.category);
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
  }

  const genreRows = Object.entries(genreMap).map(([genre, stacks]) => ({
    genre,
    html: stacks.html || 0,
    react: stacks.react || 0,
    vue: stacks.vue || 0,
    nextjs: stacks.nextjs || 0,
    total: Object.values(stacks).reduce((a, b) => a + b, 0),
  }));

  return {
    templateCount: templates.length,
    industryCount: categories.size,
    categories: Array.from(categories).sort(),
    presentTags: Array.from(presentTags).sort(),
    genreRows,
    stackMap,
    platformMap,
    stackPlatformMap,
  };
}

function buildFeaturedTemplates(templates) {
  const byId = new Map();
  for (const t of templates) {
    if (t.id) byId.set(t.id, t);
  }

  const picked = [];
  const seen = new Set();
  for (const id of FEATURED_REEL_IDS) {
    const found = byId.get(id);
    if (found && !seen.has(found.id)) {
      picked.push(found);
      seen.add(found.id);
    }
  }

  const defaultSorted = [...templates].sort((a, b) => {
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
    if (seen.has(t.id)) {
      addedGrid++;
      continue;
    }
    if (addedGrid < 24) {
      picked.push(t);
      seen.add(t.id);
      addedGrid++;
    } else {
      break;
    }
  }

  return picked.map(toCompactEntry);
}

compiledTemplates.sort((a, b) => {
  if (a.category !== b.category) {
    return a.category.localeCompare(b.category);
  }
  return a.id.localeCompare(b.id);
});

for (const outFile of [catalogDest, catalogStatsDest, featuredTemplatesDest, compactCatalogDest]) {
  const dir = path.dirname(outFile);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

const compactTemplates = compiledTemplates.map(toCompactEntry);
const catalogStats = buildCatalogStats(compiledTemplates);
const featuredTemplates = buildFeaturedTemplates(compiledTemplates);

fs.writeFileSync(catalogDest, JSON.stringify(compiledTemplates, null, 2) + '\n', 'utf8');
fs.writeFileSync(catalogStatsDest, JSON.stringify(catalogStats, null, 2) + '\n', 'utf8');
fs.writeFileSync(featuredTemplatesDest, JSON.stringify(featuredTemplates) + '\n', 'utf8');
fs.writeFileSync(compactCatalogDest, JSON.stringify(compactTemplates), 'utf8');

console.log(`Successfully compiled ${compiledTemplates.length} templates into ${catalogDest}!`);
console.log(
  `Emitted showcase split artifacts: catalog-stats.json (${(fs.statSync(catalogStatsDest).size / 1024).toFixed(1)} KB), ` +
  `featured-templates.json (${featuredTemplates.length} items, ${(fs.statSync(featuredTemplatesDest).size / 1024).toFixed(1)} KB), ` +
  `templates-catalog.json (${(fs.statSync(compactCatalogDest).size / 1024).toFixed(1)} KB).`
);

#!/usr/bin/env node
/**
 * Portfolio Builder MCP Server (stdio JSON-RPC 2.0, zero external dependencies).
 * Exposes 6 inspection/recommendation tools, Agent Kit resources, and vertical prompts
 * over standard MCP stdio so Antigravity, Claude Code, Cursor, Windsurf, and VS Code
 * can discover verified templates, components, and coding rules directly.
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const repoRoot = path.resolve(__dirname, '..');
const templatesRoot = path.join(repoRoot, 'templates');
const dataRoot = path.join(repoRoot, 'showcase', 'src', 'data');
const agentKitRoot = path.join(repoRoot, 'agent-kit');

const COMPONENT_GROUPS = [
  {
    id: 'text',
    label: 'Text',
    description: 'Reveals, kinetic display type, editorial layouts, and text physics.',
    subcategories: [
      { shelfCat: 'Text Effects & Animations', label: 'Reveals & Kinetic Type' },
      { shelfCat: 'Editorial & Type', label: 'Editorial & Typography' },
    ],
  },
  {
    id: 'backgrounds',
    label: 'Backgrounds',
    description: 'WebGL shaders, canvas fields, mesh gradients, and ambient surfaces.',
    subcategories: [
      { shelfCat: 'Canvas & Shaders', label: 'Canvas & WebGL Shaders' },
      { shelfCat: 'Backgrounds & Meshes', label: 'Gradients, Beams & Meshes' },
      { shelfCat: 'Glow & Shades', label: 'Ambient Glow & Elevation' },
    ],
  },
  {
    id: 'galleries',
    label: 'Images & Galleries',
    description: 'Carousels, comparison sliders, scroll stories, and parallax showcases.',
    subcategories: [
      { shelfCat: 'Sliders', label: 'Carousels & Comparison Sliders' },
      { shelfCat: 'Scroll & Parallax', label: 'Scroll Stories & Parallax' },
      { shelfCat: 'Hover effects', label: 'Image & Hover Transitions' },
    ],
  },
  {
    id: 'interface',
    label: 'Interface',
    description: 'Navigation, buttons, interactive cards, forms, overlays, and developer widgets.',
    subcategories: [
      { shelfCat: 'Nav bars', label: 'Navigation Bars' },
      { shelfCat: 'Mobile menus', label: 'Mobile Menus & Drawers' },
      { shelfCat: 'Bottom bars', label: 'Bottom Bars & Docks' },
      { shelfCat: 'Buttons', label: 'Buttons & Actions' },
      { shelfCat: 'Card effects', label: 'Interactive Cards' },
      { shelfCat: 'Forms', label: 'Forms & Controls' },
      { shelfCat: 'Tabs & popups', label: 'Tabs, Modals & Tooltips' },
      { shelfCat: 'Overlays & Command', label: 'Command Palettes & Toasts' },
      { shelfCat: 'Badges & Chips', label: 'Badges, Chips & Avatars' },
      { shelfCat: 'Loaders & Spinners', label: 'Loaders & Skeletons' },
      { shelfCat: 'Interactive Tools', label: 'Interactive Widgets' },
      { shelfCat: 'More pieces', label: 'Switches, Accordions & Marquees' },
    ],
  },
  {
    id: 'sections',
    label: 'Page Sections',
    description: 'Bento layouts, pricing tables, process timelines, and social proof blocks.',
    subcategories: [
      { shelfCat: 'Bento & Pricing', label: 'Bento Grids & Pricing' },
      { shelfCat: 'Timelines & How It Works', label: 'Timelines & Process' },
      { shelfCat: 'Customer Designs', label: 'Testimonials & Proof' },
      { shelfCat: 'Page pieces', label: 'Headers, Footers & Steps' },
    ],
  },
  {
    id: '3d-cursors',
    label: '3D, Tactile & Cursors',
    description: '3D perspective depth scenes, tactile stacks, and pointer trails.',
    subcategories: [
      { shelfCat: '3D & Perspective', label: '3D Depth & Perspective' },
      { shelfCat: 'Cursor & Trails', label: 'Custom Cursors & Trails' },
    ],
  },
];

let cache = null;

function safeReadJson(filePath, fallback) {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return fallback;
  }
}

function readAgentKitItems() {
  const items = [];
  if (!fs.existsSync(agentKitRoot)) return items;

  const coreSkillPath = path.join(agentKitRoot, 'SKILL.md');
  if (fs.existsSync(coreSkillPath)) {
    items.push({
      kind: 'skill',
      slug: 'SKILL',
      title: 'Portfolio Builder Core Skill',
      uri: 'portfoliobuilder://agent-kit/SKILL.md',
      relPath: 'agent-kit/SKILL.md',
      content: fs.readFileSync(coreSkillPath, 'utf8'),
    });
  }

  for (const [dirName, kind] of [
    ['design-skills', 'design-skill'],
    ['prompts', 'prompt'],
    ['recipes', 'recipe'],
  ]) {
    const subDir = path.join(agentKitRoot, dirName);
    if (!fs.existsSync(subDir)) continue;
    for (const fn of fs.readdirSync(subDir).sort()) {
      if (!fn.endsWith('.md')) continue;
      const fullPath = path.join(subDir, fn);
      const content = fs.readFileSync(fullPath, 'utf8');
      const heading = content.match(/^#\s+(.+)$/m);
      const slug = fn.replace(/\.md$/i, '');
      items.push({
        kind,
        slug,
        title: heading ? heading[1].trim() : slug,
        uri: `portfoliobuilder://agent-kit/${dirName}/${fn}`,
        relPath: `agent-kit/${dirName}/${fn}`,
        content,
      });
    }
  }

  return items;
}

function loadStore() {
  if (cache) return cache;
  const templates = safeReadJson(path.join(dataRoot, 'templates.json'), []);
  const componentsMeta = safeReadJson(path.join(dataRoot, 'components-meta.json'), { categories: [] });
  const componentsRegistry = safeReadJson(path.join(dataRoot, 'components-registry.json'), { packs: [] });
  const catalogStats = safeReadJson(path.join(dataRoot, 'catalog-stats.json'), {});
  const agentKit = readAgentKitItems();

  const vocabSet = new Set();
  const indexedTemplates = templates.map((t) => {
    const fields = [
      t.id,
      t.name,
      t.role,
      t.category,
      t.subCategoryLabel,
      t.stack,
      t.theme,
      t.tone,
      t.headline,
      t.description,
      ...(t.aliases || []),
      ...(t.tags || []),
      ...(t.colors || []),
      ...(t.styles || []),
      ...(t.keywords || []),
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    const tokens = fields.split(/[^a-z0-9]+/).filter((w) => w.length >= 2);
    for (const w of tokens) vocabSet.add(w);
    return { item: t, hay: fields, tokenSet: new Set(tokens) };
  });

  cache = {
    templates,
    indexedTemplates,
    vocab: Array.from(vocabSet),
    componentsMeta,
    componentsRegistry,
    catalogStats,
    agentKit,
  };
  return cache;
}

function damerauOneOrZero(a, b) {
  if (a === b) return true;
  const la = a.length;
  const lb = b.length;
  if (Math.abs(la - lb) > 1) return false;

  if (la === lb) {
    const diffs = [];
    for (let i = 0; i < la; i++) {
      if (a[i] !== b[i]) diffs.push(i);
      if (diffs.length > 2) return false;
    }
    if (diffs.length === 1) return true;
    if (
      diffs.length === 2 &&
      diffs[1] === diffs[0] + 1 &&
      a[diffs[0]] === b[diffs[1]] &&
      a[diffs[1]] === b[diffs[0]]
    ) {
      return true;
    }
    return false;
  }

  const shortStr = la < lb ? a : b;
  const longStr = la < lb ? b : a;
  let i = 0;
  let j = 0;
  let skipped = false;
  while (i < shortStr.length && j < longStr.length) {
    if (shortStr[i] === longStr[j]) {
      i++;
      j++;
    } else {
      if (skipped) return false;
      skipped = true;
      j++;
    }
  }
  return true;
}

function resolveCanonicalTokens(query, vocab) {
  const stopWords = new Set(['a', 'an', 'and', 'for', 'in', 'of', 'on', 'the', 'to', 'with', 'portfolio', 'website', 'websites', 'template', 'templates']);
  const rawTokens = String(query || '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w && !stopWords.has(w));

  return rawTokens.map((tok) => {
    if (tok.length < 4) return { raw: tok, variants: [tok] };
    const variants = [tok];
    for (const word of vocab) {
      if (word !== tok && word.length >= 4 && damerauOneOrZero(tok, word)) {
        variants.push(word);
        if (variants.length >= 5) break;
      }
    }
    return { raw: tok, variants };
  });
}

function resolveLiveUrl(t) {
  const dep = t.deployment || {};
  if (dep.liveUrl) return dep.liveUrl;
  const pathParts = String(t.path || '').split('/');
  const tail = pathParts.slice(3).join('/');
  return tail ? `https://sudiptasanki.github.io/PortfolioBuilder/${tail}/index.html` : '';
}

function formatTemplateSummary(t) {
  return {
    id: t.id,
    name: t.name,
    role: t.role || '',
    category: t.category,
    stack: t.stack,
    tone: t.tone || '',
    colors: t.colors || [],
    styles: t.styles || [],
    palette: t.palette || null,
    headline: t.headline || '',
    path: t.path,
    liveUrl: resolveLiveUrl(t),
  };
}

function handleSearchTemplates(args) {
  const store = loadStore();
  const limit = Math.max(1, Math.min(30, Number(args?.limit) || 10));
  const query = String(args?.query || '').trim();
  const category = String(args?.category || '').trim().toLowerCase();
  const stack = String(args?.stack || '').trim().toLowerCase();
  const tone = String(args?.tone || '').trim().toLowerCase();
  const color = String(args?.color || '').trim().toLowerCase();
  const style = String(args?.style || '').trim().toLowerCase();

  const resolvedTerms = resolveCanonicalTokens(query, store.vocab);
  const scored = [];

  for (const entry of store.indexedTemplates) {
    const t = entry.item;
    if (category && String(t.category || '').toLowerCase() !== category) continue;
    if (stack && !String(t.stack || '').toLowerCase().includes(stack)) continue;
    if (tone && String(t.tone || '').toLowerCase() !== tone) continue;
    if (color && !(t.colors || []).some((c) => String(c).toLowerCase().includes(color))) continue;
    if (
      style &&
      !(t.styles || []).some((s) => String(s).toLowerCase().includes(style)) &&
      !(t.tags || []).some((s) => String(s).toLowerCase().includes(style))
    ) {
      continue;
    }

    if (resolvedTerms.length === 0) {
      scored.push({ score: 1, item: t });
      continue;
    }

    let matchedTerms = 0;
    let totalWeight = 0;
    const nameLower = String(t.name || '').toLowerCase();
    const roleLower = String(t.role || '').toLowerCase();

    for (const term of resolvedTerms) {
      const hit = term.variants.some((v) => entry.hay.includes(v));
      if (hit) {
        matchedTerms++;
        totalWeight += 1;
        if (term.variants.some((v) => nameLower.includes(v) || roleLower.includes(v))) {
          totalWeight += 2;
        }
      }
    }

    if (matchedTerms === resolvedTerms.length) {
      scored.push({ score: totalWeight + 10, item: t });
    } else if (resolvedTerms.length > 1 && matchedTerms > 0) {
      scored.push({ score: matchedTerms + totalWeight * 0.25, item: t });
    }
  }

  scored.sort((a, b) => b.score - a.score || String(a.item.name).localeCompare(String(b.item.name)));
  return {
    totalMatched: scored.length,
    results: scored.slice(0, limit).map((s) => formatTemplateSummary(s.item)),
  };
}

function handleGetTemplateCode(args) {
  const store = loadStore();
  const maxChars = Math.max(500, Math.min(30000, Number(args?.maxCharsPerFile) || 8000));
  const idOrPath = String(args?.templateId || args?.path || '').trim();
  if (!idOrPath) {
    throw new Error('Provide either templateId or path.');
  }

  let matched = store.templates.find(
    (t) => t.id === idOrPath || t.path === idOrPath.replace(/\\/g, '/')
  );
  const relPath = matched ? matched.path : idOrPath.replace(/\\/g, '/').replace(/^\/+/, '');
  const resolvedDir = path.resolve(repoRoot, relPath);
  const relFromTemplates = path.relative(templatesRoot, resolvedDir);

  if (
    !relFromTemplates ||
    relFromTemplates.startsWith('..') ||
    path.isAbsolute(relFromTemplates)
  ) {
    throw new Error('Access denied: template path must resolve inside templates/.');
  }
  if (!fs.existsSync(resolvedDir) || !fs.statSync(resolvedDir).isDirectory()) {
    throw new Error(`Template directory not found: ${relPath}`);
  }

  if (!matched) {
    const metaFile = path.join(resolvedDir, 'template.json');
    if (fs.existsSync(metaFile)) {
      matched = safeReadJson(metaFile, { id: path.basename(resolvedDir), path: relPath });
    }
  }

  const allowedExts = new Set(['.json', '.html', '.css', '.js', '.ts', '.tsx', '.jsx', '.md']);
  const files = {};
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (['node_modules', '.git', 'dist', 'out', '.next'].includes(entry.name)) continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (entry.isFile() && allowedExts.has(path.extname(entry.name).toLowerCase())) {
        const rel = path.relative(resolvedDir, full).replace(/\\/g, '/');
        const content = fs.readFileSync(full, 'utf8');
        files[rel] =
          content.length > maxChars
            ? `${content.slice(0, maxChars)}\n/* ... truncated at ${maxChars} chars (${content.length} total) ... */`
            : content;
      }
    }
  };
  walk(resolvedDir);

  return {
    template: matched ? formatTemplateSummary(matched) : { path: relPath },
    files,
  };
}

function handleListComponentTaxonomy() {
  const store = loadStore();
  const byName = new Map((store.componentsMeta.categories || []).map((c) => [c.name, c]));
  const groups = COMPONENT_GROUPS.map((group) => {
    const subcategories = group.subcategories.map((sub) => {
      const found = byName.get(sub.shelfCat) || {};
      return {
        label: sub.label,
        shelfCategory: sub.shelfCat,
        count: found.count || 0,
        families: found.families || 0,
        cssCount: found.cssCount || 0,
        jsCount: found.jsCount || 0,
        samples: found.samples || [],
      };
    });
    return {
      id: group.id,
      label: group.label,
      description: group.description,
      totalCount: subcategories.reduce((sum, s) => sum + s.count, 0),
      subcategories,
    };
  });

  return {
    totals: {
      pieces: store.componentsMeta.totalPieces || 0,
      families: store.componentsMeta.familyCount || 0,
      categories: store.componentsMeta.categoryCount || 0,
      palettes: store.componentsMeta.paletteCount || 0,
      symbols: store.componentsMeta.symbolCount || 0,
      motionEffects: store.componentsMeta.motionCount || 0,
      standalonePacks: store.componentsRegistry.packCount || 0,
      standalonePackModules: store.componentsRegistry.packModuleCount || 0,
    },
    groups,
    packs: (store.componentsRegistry.packs || []).map((p) => ({
      id: p.id,
      name: p.name,
      moduleCount: p.moduleCount,
      stacks: p.stacks,
      href: p.href,
      detail: p.detail,
    })),
  };
}

function handleSearchComponents(args) {
  const store = loadStore();
  const query = String(args?.query || '').trim().toLowerCase();
  const groupFilter = String(args?.group || '').trim().toLowerCase();
  const taxonomy = handleListComponentTaxonomy();

  const matchingSubcategories = [];
  for (const group of taxonomy.groups) {
    if (groupFilter && group.id !== groupFilter && group.label.toLowerCase() !== groupFilter) {
      continue;
    }
    for (const sub of group.subcategories) {
      const hay = `${group.label} ${sub.label} ${sub.shelfCategory} ${sub.samples.join(' ')}`.toLowerCase();
      if (!query || hay.includes(query)) {
        matchingSubcategories.push({
          group: group.label,
          ...sub,
        });
      }
    }
  }

  const matchingPacks = (store.componentsRegistry.packs || [])
    .filter((p) => {
      if (!query) return true;
      const hay = `${p.name} ${p.detail} ${(p.stacks || []).join(' ')}`.toLowerCase();
      return hay.includes(query);
    })
    .map((p) => ({
      id: p.id,
      name: p.name,
      moduleCount: p.moduleCount,
      stacks: p.stacks,
      href: p.href,
      detail: p.detail,
    }));

  return {
    query: query || 'all',
    subcategories: matchingSubcategories,
    packs: matchingPacks,
  };
}

function handleRecommendPortfolioStack(args) {
  const store = loadStore();
  const brief = String(args?.brief || '').trim();
  if (!brief) throw new Error('Provide a brief describing the portfolio project.');

  const templatesMatch = handleSearchTemplates({
    query: brief,
    stack: args?.stack || '',
    tone: args?.tone || '',
    limit: 5,
  });

  const lower = brief.toLowerCase();
  let suggestedDesignSkill = 'dark-precision';
  if (/writer|editorial|architect|film|magazine|art|interior/.test(lower)) {
    suggestedDesignSkill = 'editorial-serif';
  } else if (/photo|cinema|music|audio|darkroom|game|3d/.test(lower)) {
    suggestedDesignSkill = 'cinematic-darkroom';
  } else if (/security|terminal|linux|cli|hacker|devops/.test(lower)) {
    suggestedDesignSkill = 'terminal-mono';
  } else if (/research|professor|academic|doctor|health|teacher|farm/.test(lower)) {
    suggestedDesignSkill = 'warm-craft';
  } else if (/aerospace|aviation|rail|hardware|robotics|telemetry/.test(lower)) {
    suggestedDesignSkill = 'blueprint-telemetry';
  } else if (/saas|founder|product|startup/.test(lower)) {
    suggestedDesignSkill = 'bento-product';
  } else if (/swiss|industrial|minimal/.test(lower)) {
    suggestedDesignSkill = 'swiss-grid';
  }

  let suggestedRecipe = 'developer-portfolio-page';
  if (/studio|agency|film|photo|creative/.test(lower)) {
    suggestedRecipe = 'creative-studio-showcase';
  } else if (/founder|saas|product|startup/.test(lower)) {
    suggestedRecipe = 'product-launch-bento';
  } else if (/research|academic|professor|lab|cv/.test(lower)) {
    suggestedRecipe = 'academic-cv-research';
  }

  const skillObj = store.agentKit.find((i) => i.slug === suggestedDesignSkill);
  const recipeObj = store.agentKit.find((i) => i.slug === suggestedRecipe);

  return {
    brief,
    recommendedTemplates: templatesMatch.results,
    suggestedDesignSkill: skillObj ? { slug: skillObj.slug, title: skillObj.title, relPath: skillObj.relPath } : null,
    suggestedRecipe: recipeObj ? { slug: recipeObj.slug, title: recipeObj.title, relPath: recipeObj.relPath } : null,
    recommendedComponentCategories: [
      'Nav bars',
      'Text Effects & Animations',
      'Bento & Pricing',
      'Card effects',
      'Timelines & How It Works',
    ],
  };
}

function handleGetAgentKitItem(args) {
  const store = loadStore();
  const slug = String(args?.slug || '').trim().toLowerCase();
  const kind = String(args?.kind || '').trim().toLowerCase();

  if (!slug) {
    return {
      items: store.agentKit
        .filter((i) => !kind || i.kind === kind)
        .map(({ kind: k, slug: s, title, relPath, uri }) => ({ kind: k, slug: s, title, relPath, uri })),
    };
  }

  const item = store.agentKit.find(
    (i) => (i.slug.toLowerCase() === slug || i.relPath.toLowerCase() === slug) && (!kind || i.kind === kind)
  );
  if (!item) {
    throw new Error(`Agent Kit item '${slug}' not found.`);
  }
  return item;
}

const TOOLS = [
  {
    name: 'search_templates',
    description: 'Search 917 portfolio templates by style, color, role, industry category, or stack.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Free-text semantic query (e.g. "y2k gaming", "dark gold architect")' },
        category: { type: 'string', description: 'Optional 18-industry slug such as technical, creative, research, gaming' },
        stack: { type: 'string', description: 'Optional stack filter (HTML/CSS/JS, React, Next.js, Vue)' },
        tone: { type: 'string', description: 'Optional tone filter (dark, light)' },
        color: { type: 'string', description: 'Optional dominant palette color keyword' },
        style: { type: 'string', description: 'Optional visual style tag' },
        limit: { type: 'number', description: 'Maximum results (1-30, default 10)' },
      },
    },
  },
  {
    name: 'get_template_code',
    description: 'Read template.json and source files (HTML, CSS, JS) from a template by id or repository path.',
    inputSchema: {
      type: 'object',
      properties: {
        templateId: { type: 'string', description: 'Template id from search_templates (e.g. "algae-glow")' },
        path: { type: 'string', description: 'Relative repository path under templates/' },
        maxCharsPerFile: { type: 'number', description: 'Character cap per returned file (default 8000)' },
      },
    },
  },
  {
    name: 'list_component_taxonomy',
    description: 'Return the 6-group React Bits-inspired component taxonomy mapped to all 26 Effects Shelf categories and 8 standalone packs.',
    inputSchema: {
      type: 'object',
      properties: {},
    },
  },
  {
    name: 'search_components',
    description: 'Search Effects Shelf component categories, sample modules, and standalone packs.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Keyword to filter components and packs' },
        group: { type: 'string', description: 'Optional top-level group id (text, backgrounds, galleries, interface, sections, 3d-cursors)' },
      },
    },
  },
  {
    name: 'recommend_portfolio_stack',
    description: 'Recommend matching starter templates, Design Skill, Recipe, and component categories for a portfolio brief.',
    inputSchema: {
      type: 'object',
      properties: {
        brief: { type: 'string', description: 'Short description of the person, role, aesthetic, or tech stack' },
        tone: { type: 'string', description: 'Optional preferred tone (dark or light)' },
        stack: { type: 'string', description: 'Optional framework preference' },
      },
      required: ['brief'],
    },
  },
  {
    name: 'get_agent_kit_item',
    description: 'List or read the core SKILL.md, Design Skills, Prompts, or Assembly Recipes from agent-kit/.',
    inputSchema: {
      type: 'object',
      properties: {
        slug: { type: 'string', description: 'Item slug (omit to list all Agent Kit entries, e.g. "SKILL", "dark-precision", "software-engineer")' },
        kind: { type: 'string', description: 'Optional filter: skill, design-skill, prompt, recipe' },
      },
    },
  },
];

function send(obj) {
  process.stdout.write(`${JSON.stringify(obj)}\n`);
}

function sendResult(id, result) {
  send({ jsonrpc: '2.0', id, result });
}

function sendError(id, code, message) {
  send({ jsonrpc: '2.0', id, error: { code, message } });
}

function handleRequest(msg) {
  if (!msg || typeof msg !== 'object') return;
  const { id, method, params } = msg;

  // Notifications without id do not receive responses
  if (id === undefined || id === null) {
    return;
  }

  try {
    if (method === 'initialize') {
      return sendResult(id, {
        protocolVersion: params?.protocolVersion || '2024-11-05',
        capabilities: {
          tools: {},
          resources: {},
          prompts: {},
        },
        serverInfo: {
          name: 'portfolio-builder-mcp',
          version: '1.0.0',
        },
      });
    }

    if (method === 'ping') {
      return sendResult(id, {});
    }

    if (method === 'tools/list') {
      return sendResult(id, { tools: TOOLS });
    }

    if (method === 'tools/call') {
      const name = params?.name;
      const args = params?.arguments || {};
      let payload;
      if (name === 'search_templates') payload = handleSearchTemplates(args);
      else if (name === 'get_template_code') payload = handleGetTemplateCode(args);
      else if (name === 'list_component_taxonomy') payload = handleListComponentTaxonomy();
      else if (name === 'search_components') payload = handleSearchComponents(args);
      else if (name === 'recommend_portfolio_stack') payload = handleRecommendPortfolioStack(args);
      else if (name === 'get_agent_kit_item') payload = handleGetAgentKitItem(args);
      else return sendError(id, -32601, `Unknown tool: ${name}`);

      return sendResult(id, {
        content: [{ type: 'text', text: JSON.stringify(payload, null, 2) }],
      });
    }

    if (method === 'resources/list') {
      const store = loadStore();
      return sendResult(id, {
        resources: store.agentKit.map((item) => ({
          uri: item.uri,
          name: item.title,
          description: `${item.kind}: ${item.relPath}`,
          mimeType: 'text/markdown',
        })),
      });
    }

    if (method === 'resources/read') {
      const uri = String(params?.uri || '');
      const store = loadStore();
      const found = store.agentKit.find((item) => item.uri === uri);
      if (!found) return sendError(id, -32602, `Resource not found: ${uri}`);
      return sendResult(id, {
        contents: [{ uri: found.uri, mimeType: 'text/markdown', text: found.content }],
      });
    }

    if (method === 'prompts/list') {
      const store = loadStore();
      return sendResult(id, {
        prompts: store.agentKit
          .filter((i) => i.kind === 'prompt')
          .map((p) => ({
            name: p.slug,
            description: p.title,
          })),
      });
    }

    if (method === 'prompts/get') {
      const name = String(params?.name || '');
      const store = loadStore();
      const found = store.agentKit.find((i) => i.kind === 'prompt' && i.slug === name);
      if (!found) return sendError(id, -32602, `Prompt not found: ${name}`);
      return sendResult(id, {
        description: found.title,
        messages: [
          {
            role: 'user',
            content: { type: 'text', text: found.content },
          },
        ],
      });
    }

    return sendError(id, -32601, `Method not found: ${method}`);
  } catch (err) {
    return sendError(id, -32000, err instanceof Error ? err.message : String(err));
  }
}

function startStdio() {
  if (process.argv.includes('--check')) {
    const store = loadStore();
    process.stderr.write(
      `[mcp-check] OK: ${store.templates.length} templates, ${(store.componentsMeta.categories || []).length} component categories, ${store.agentKit.length} agent-kit items.\n`
    );
    return;
  }

  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  rl.on('line', (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    try {
      const parsed = JSON.parse(trimmed);
      handleRequest(parsed);
    } catch {
      sendError(null, -32700, 'Parse error');
    }
  });
}

if (require.main === module) {
  startStdio();
}

module.exports = {
  handleSearchTemplates,
  handleGetTemplateCode,
  handleListComponentTaxonomy,
  handleSearchComponents,
  handleRecommendPortfolioStack,
  handleGetAgentKitItem,
};

/**
 * build-ai-discovery.js
 * Deterministically compiles SEO, AEO, and GEO discovery artifacts from centralized registry data:
 *   - showcase/public/llms.txt                  (llmstxt.org summary index)
 *   - showcase/public/llms-full.txt             (complete LLM & coding-agent reference + AEO Q&A)
 *   - showcase/public/.well-known/agent.json    (machine-readable agent & MCP capability manifest)
 *   - showcase/public/data/components-index.json (public JSON index for all 7,357 UI components & packs)
 *   - showcase/public/robots.txt                (explicit search & AI crawler policy, disallow /admin/)
 *   - showcase/public/sitemap.xml               (indexable HTML sitemap for Google, Bing, and AI engines)
 *   - showcase/public/data/new-badges.json      (post-baseline entity ledger for Effects Shelf & UI)
 *
 * Zero volatile wall-clock timestamps are emitted so repeated runs keep git status clean.
 */

const fs = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '..');
const publicDir = path.join(repoRoot, 'showcase', 'public');
const SITE_ORIGIN = 'https://portfoliobuilders.pages.dev';
const GITHUB_REPO = 'https://github.com/SudiptaSanki/PortfolioBuilder';

function readJson(relPath) {
  return JSON.parse(fs.readFileSync(path.join(repoRoot, relPath), 'utf8'));
}

function buildAiDiscovery() {
  const stats = readJson('showcase/src/data/catalog-stats.json');
  const compMeta = readJson('showcase/src/data/components-meta.json');
  const compReg = readJson('showcase/src/data/components-registry.json');
  const toolsReg = readJson('showcase/src/data/tools-registry.json');
  const badgePolicy = readJson('registry/new-badge-policy.json');
  const timestamps = readJson('registry/timestamps.json');
  const fullCatalog = readJson('showcase/public/data/templates-catalog.json');

  const tplCount = stats.templateCount;
  const indCount = stats.industryCount;
  const htmlCount = (stats.stackMap && stats.stackMap.html) || 0;
  const compCount = compMeta.totalPieces;
  const catCount = compMeta.categoryCount;
  const packCount = compReg.packCount;
  const packModCount = compReg.packModuleCount;
  const toolCount = toolsReg.count;
  const lastModDate = stats.latestRegisteredAt || badgePolicy.baselineEpoch;

  const industriesLine = (stats.categoriesMeta || [])
    .map((c) => `- **${c.label}** (\`${c.id}\`): ${c.count} live templates (${SITE_ORIGIN}/templates/?q=${encodeURIComponent(c.id)})`)
    .join('\n');

  const componentCatsLine = (compMeta.categories || [])
    .map((c) => `- **${c.name}**: ${c.count} components (${c.cssCount} pure CSS, ${c.jsCount} interactive JS)`)
    .join('\n');

  const toolsLine = (toolsReg.tools || [])
    .map((t) => `- **${t.name}** (\`${SITE_ORIGIN}${t.url}\`): ${t.subtitle}. ${t.description}`)
    .join('\n');

  const packsLine = (compReg.packs || [])
    .map((p) => `- **${p.name}** (\`${SITE_ORIGIN}${p.href}\`): ${p.moduleCount} modules (${(p.stacks || []).join(', ')})`)
    .join('\n');

  const highlightIds = [
    'holt-industrial-spatial-studio',
    'kora-analog-darkroom-studio',
    'ai-bento-dashboard',
    'modern-react-profile',
    'cyberpunk-portfolio',
    'fantasy-portfolio',
    'multiverse-portfolio',
    'rail-planet-portfolio',
    'dr-chen-vet-nextjs',
    'prof-nair-econ-nextjs',
    'doctor-clinical-clean',
    'personal-trainer-fit-transform',
  ];
  const catalogById = new Map(fullCatalog.map((t) => [t.id, t]));
  const notableTemplatesLine = highlightIds
    .map((id) => catalogById.get(id))
    .filter(Boolean)
    .map((t) => {
      const liveUrl = t.deployment && t.deployment.liveUrl ? t.deployment.liveUrl : `${SITE_ORIGIN}/templates/?q=${encodeURIComponent(t.name)}`;
      return `- **${t.name}** (${t.role || t.category}, ${t.stack}): ${t.description || t.theme || ''} Live: ${liveUrl}`;
    })
    .join('\n');

  // 1. Concise /llms.txt (llmstxt.org specification)
  const llmsTxt = `# Portfolio Builder

> Free, MIT-licensed open-source directory of ${tplCount} live deployed portfolio websites across ${indCount} industries (HTML/CSS/JS, React, Next.js, Vue, 3D WebGL/Three.js), paired with ${compCount.toLocaleString('en-US')} copyable interactive UI components across ${catCount} categories and ${packCount} multi-stack packs, a no-code drag-and-drop Visual Page Studio with standalone \`blob:\` live tab preview and 7-format code export, ${toolCount} browser frontend generators, and a zero-dependency stdio MCP server.

- Canonical website: ${SITE_ORIGIN}/
- Full AI & AEO reference manual: ${SITE_ORIGIN}/llms-full.txt
- Machine-readable agent manifest: ${SITE_ORIGIN}/.well-known/agent.json
- Live JSON templates catalog (${tplCount} items): ${SITE_ORIGIN}/data/templates-catalog.json
- Live JSON components index (${compCount.toLocaleString('en-US')} pieces, ${packCount} packs): ${SITE_ORIGIN}/data/components-index.json
- XML sitemap: ${SITE_ORIGIN}/sitemap.xml
- GitHub repository (MIT License): ${GITHUB_REPO}

## Primary Platform Pages

- [Home](${SITE_ORIGIN}/): Live interactive portfolio stage, instant typo-tolerant semantic search, 3-era moving template wall, FAQs, and open sponsor slots.
- [Templates Directory](${SITE_ORIGIN}/templates/): Search, filter, and live-preview all ${tplCount} deployed portfolio templates by industry, visual style (3D WebGL, cyberpunk, fantasy, AI bento, minimal, brutalist, editorial, Y2K), color palette, role, and stack, or send any template straight into Visual Page Studio.
- [Component Labs & Visual Page Studio](${SITE_ORIGIN}/labs/): Two workspaces: (1) Browse ${compCount.toLocaleString('en-US')} live CSS/JS components across ${catCount} categories and ${packCount} packs and (2) Visual Page Studio (import sections from any of the ${tplCount} templates, drag-and-drop reorder, edit text/colors/spacing without coding, preview in a synced standalone \`blob:\` browser tab, and export in HTML, Split HTML/CSS/JS, Tailwind, React TSX/JSX, Next.js, Vue 3, and Svelte).
- [UI Components Catalog](${SITE_ORIGIN}/components/): Explore all ${compCount.toLocaleString('en-US')} interactive Effects Shelf components and ${packCount} standalone packs (${packModCount} modules).
- [Browser Studio Tools](${SITE_ORIGIN}/tools/): ${toolCount} self-contained browser generators (Shape Forge SVG, Refract GLSL Shaders, Fluid Type Lab, Spring & Easing Editor, Bento Blueprint, Foley WebAudio Kit, Tabstop ARIA Kit).
- [Platform & Component Guide](${SITE_ORIGIN}/guide/): Plain-language step-by-step instructions for non-coders, frontend developers, and AI coding assistants.
- [Agent Kit & MCP Server](${SITE_ORIGIN}/agent-kit/): Connect Claude Code, Gemini CLI, ChatGPT/Codex, Cursor, or Antigravity via \`mcp/server.js\` (6 MCP tools, 8 design skills, 6 prompts, and 4 recipes).
- [Sponsors](${SITE_ORIGIN}/sponsors/): Transparent open sponsorship tiers supporting free multi-shard template hosting.
- [Architecture & Shards](${SITE_ORIGIN}/info/): Live telemetry across GitHub Pages, Cloudflare Pages, Vercel, Netlify, and Firebase Hosting shards.
- [Terms & Attribution](${SITE_ORIGIN}/terms/): Educational use notice, contributor ownership retention, MIT license terms, and attribution workflow.

## Popular Direct Search Links

- [3D & WebGL Portfolio Websites](${SITE_ORIGIN}/templates/?q=3d+websites)
- [Cyberpunk 3D Portfolios](${SITE_ORIGIN}/templates/?q=cyberpunk+3d)
- [Fantasy 3D Realm Portfolios](${SITE_ORIGIN}/templates/?q=fantasy+3d)
- [AI Bento Dashboard Portfolios](${SITE_ORIGIN}/templates/?q=ai+bento)
- [Minimal & Editorial Doctor / Medical Portfolios](${SITE_ORIGIN}/templates/?q=cream+minimal+doctor)
- [React & Next.js Portfolios](${SITE_ORIGIN}/templates/?q=react)
`;

  // 2. Comprehensive /llms-full.txt for ChatGPT, Gemini, Claude, Perplexity, and coding agents
  const llmsFullTxt = `# Portfolio Builder: Complete Platform, Templates, Components & AI Agent Reference

Canonical URL: ${SITE_ORIGIN}/
Repository: ${GITHUB_REPO}
License: MIT
Catalog Checksum: ${stats.checksum}
Last Updated: ${lastModDate}
Inventory: ${tplCount} live portfolio templates (${htmlCount} pure HTML/CSS/JS plus React, Next.js, and Vue) | ${indCount} industries | ${compCount.toLocaleString('en-US')} UI components across ${catCount} categories | ${packCount} multi-stack component packs (${packModCount} modules) | ${toolCount} browser studio tools | 6 stdio MCP tools

---

## 1. Quick Answers (AEO & GEO Fact Sheet)

### What is Portfolio Builder?
Portfolio Builder (${SITE_ORIGIN}/) is a free, MIT-licensed open-source directory of ${tplCount} live deployed portfolio websites across ${indCount} industries, combined with ${compCount.toLocaleString('en-US')} interactive CSS/JS UI components, ${packCount} multi-stack component packs, a no-code drag-and-drop Visual Page Studio, ${toolCount} browser frontend tools, and a zero-dependency stdio MCP server.

### Are the portfolio templates and UI components free?
Yes. All core code authored by Portfolio Builder is MIT licensed and free to learn from, fork, customize, and deploy without paywalls or subscriptions. Before publishing commercially, replace sample names, copy, and placeholder media with your own licensed assets.

### Can non-coders edit a portfolio template without knowing HTML or React?
Yes. Open any of the ${tplCount} templates at ${SITE_ORIGIN}/templates/ and click "Open in Visual Studio" (or launch ${SITE_ORIGIN}/labs/?mode=studio). Users can extract sections from templates, drag and drop to reorder, click text, buttons, or images to edit inline, tune colors and spacing visually, preview live in a standalone \`blob:\` tab, and export clean HTML, Tailwind, React, Next.js, Vue, or Svelte code.

### How can users find specific styles like 3D websites, cyberpunk, fantasy, AI bento, or minimal doctor portfolios?
The search bar at ${SITE_ORIGIN}/ and ${SITE_ORIGIN}/templates/ uses a typo-tolerant semantic search engine that resolves industry roles, perceptual color palettes, visual styles, short prefixes (e.g., \`y2\` -> \`y2k\`), and misspelled words (e.g., \`3d websit\`, \`cybrpunk desiner\`, \`fantsy dragon\`, \`bnto ai\`).

### Where do templates run live?
All browsing, search, and brand identity live exclusively on ${SITE_ORIGIN}/. Individual template previews are served from zero-identity static hosting shards (GitHub Pages, Firebase Hosting, Vercel, Netlify, and Cloudflare Pages) whose bare root URLs redirect permanently (HTTP 301/308) back to ${SITE_ORIGIN}/.

### How can AI coding agents query Portfolio Builder programmatically?
AI assistants can fetch ${SITE_ORIGIN}/data/templates-catalog.json (${tplCount} templates) and ${SITE_ORIGIN}/data/components-index.json (${compCount.toLocaleString('en-US')} components), read ${SITE_ORIGIN}/llms-full.txt, or connect locally over stdio to \`node mcp/server.js\`.

---

## 2. Highlighted Live Templates Across Stacks

${notableTemplatesLine}

---

## 3. Page-by-Page Guide (How Every Route Works)

### A. Home (${SITE_ORIGIN}/)
- **Live Hero Stage:** Runs real deployed templates inside a responsive \`Desktop / Tablet / Mobile\` viewport switcher.
- **Zero-Dead-End Search Bar:** Accepts natural descriptions, color palettes, roles, aesthetics, short prefixes, or misspelled queries without ever returning an empty dead-end screen.
- **3-Era Moving Showcase Wall ("See them in action"):** Continuously scrolls three chronological rows (\`Latest releases\`, \`Mid-journey builds\`, \`Classic archive\`) with device-adaptive live previews, Shuffle, and Pause.
- **Sponsors Band & FAQ:** Open sponsorship tiers and direct answers covering licensing, attribution, Labs, and MCP.

### B. Templates Directory (${SITE_ORIGIN}/templates/)
- **Unified Marketplace Toolbar:** Typo-tolerant search bar with explicit search button, quick filters (\`All\`, \`Flagship\`, \`3D & WebGL\`, \`Saved\`), slide-over Filters drawer (${indCount} industries, Visual Style, Canonical Role, Tech Stack, Collection, Page Structure), and Sort menu.
- **Preview & Remix Modal:** Clicking any card opens a Desktop/Tablet/Mobile live preview with Open live URL, View source on GitHub, and Open in Visual Studio (\`/labs/?mode=studio&import=<templateId>\`).

### C. Component Labs & Visual Page Studio (${SITE_ORIGIN}/labs/ and ${SITE_ORIGIN}/components/)
1. **Browse Components (${compCount.toLocaleString('en-US')} pieces):** 6 macro-groups organizing ${catCount} categories (Text & Typography, Backgrounds & Shaders, Cards & Galleries, Controls & Interface, Page Sections, 3D & Cursors), plus Motion effects, SVG Symbols, and ${packCount} multi-stack Component Packs (${packModCount} modules).
2. **Visual Page Studio (${SITE_ORIGIN}/labs/?mode=studio):** Import real sections from any of the ${tplCount} templates, drag-and-drop reorder, click elements to edit inline or toggle raw HTML/CSS/JS, test in a live-synced \`blob:\` browser tab, and export in 7 formats (Standalone HTML, Split HTML/CSS/JS, Tailwind CSS, React TSX/JSX, Next.js App Router, Vue 3 SFC, Svelte).

### D. Browser Studio Tools (${SITE_ORIGIN}/tools/)
${toolsLine}

### E. Agent Kit & Local MCP Server (${SITE_ORIGIN}/agent-kit/)
Provides 8 Design Skills, 6 Vertical Prompts, 4 Stack Recipes, and a zero-dependency Node.js stdio MCP server (\`mcp/server.js\`).

\`\`\`json
{
  "mcpServers": {
    "portfolio-builder": {
      "command": "node",
      "args": ["/path/to/PortfolioBuilder/mcp/server.js"]
    }
  }
}
\`\`\`

Available MCP tools:
- \`search_templates\`: Semantic search across ${tplCount} templates by role, industry, color, vibe, or stack.
- \`get_template_code\`: Read full HTML/CSS/JS or framework source files of any template by ID.
- \`list_component_taxonomy\`: Inspect the 6 macro-groups and ${catCount} Effects Shelf categories.
- \`search_components\`: Find matching interactive components and packs.
- \`recommend_portfolio_stack\`: Recommend templates, components, and shard hosting for a user brief.
- \`get_agent_kit_item\`: Fetch curated design skills, prompts, and recipes.

---

## 4. Template Industries (${indCount} Categories, ${tplCount} Total Templates)

${industriesLine}

---

## 5. Component Categories (${catCount} Categories, ${compCount.toLocaleString('en-US')} Total Pieces)

${componentCatsLine}

### Standalone Multi-Stack Component Packs (${packCount} Packs, ${packModCount} Modules)

${packsLine}
`;

  // 3. Machine-readable public /data/components-index.json for GEO/AEO component search
  const componentsIndexJson = {
    schemaVersion: '1.0',
    name: 'Portfolio Builder UI Components & Packs Index',
    url: `${SITE_ORIGIN}/components/`,
    labsUrl: `${SITE_ORIGIN}/labs/`,
    toolsUrl: `${SITE_ORIGIN}/tools/`,
    updatedAt: lastModDate,
    checksum: stats.checksum,
    totals: {
      components: compCount,
      categories: catCount,
      packs: packCount,
      packModules: packModCount,
      studioTools: toolCount,
    },
    categories: (compMeta.categories || []).map((c) => ({
      name: c.name,
      slug: String(c.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
      count: c.count,
      cssCount: c.cssCount,
      jsCount: c.jsCount,
      url: `${SITE_ORIGIN}/labs/?category=${encodeURIComponent(c.name)}`,
    })),
    packs: (compReg.packs || []).map((p) => ({
      id: p.id,
      name: p.name,
      moduleCount: p.moduleCount,
      stacks: p.stacks || [],
      description: p.description || '',
      url: `${SITE_ORIGIN}${p.href}`,
    })),
    studioTools: (toolsReg.tools || []).map((t) => ({
      id: t.id,
      name: t.name,
      subtitle: t.subtitle,
      description: t.description,
      url: `${SITE_ORIGIN}${t.url}`,
    })),
  };

  // 4. Structured /.well-known/agent.json
  const agentJson = {
    schemaVersion: '1.1',
    name: 'Portfolio Builder',
    url: `${SITE_ORIGIN}/`,
    repository: GITHUB_REPO,
    license: 'MIT',
    checksum: stats.checksum,
    updatedAt: lastModDate,
    description: `Open-source directory of ${tplCount} live deployed portfolio templates, ${compCount} interactive CSS/JS UI components, ${packCount} multi-stack component packs, no-code Visual Page Studio with live template section extraction and 7-format code compiler, ${toolCount} browser frontend tools, and stdio MCP server.`,
    documentation: {
      llmsTxt: `${SITE_ORIGIN}/llms.txt`,
      llmsFullTxt: `${SITE_ORIGIN}/llms-full.txt`,
      humanGuide: `${SITE_ORIGIN}/guide/`,
      agentKit: `${SITE_ORIGIN}/agent-kit/`,
      architecture: `${SITE_ORIGIN}/info/`,
      terms: `${SITE_ORIGIN}/terms/`,
      sitemapXml: `${SITE_ORIGIN}/sitemap.xml`,
    },
    endpoints: {
      templatesCatalogJson: `${SITE_ORIGIN}/data/templates-catalog.json`,
      componentsIndexJson: `${SITE_ORIGIN}/data/components-index.json`,
      newBadgesJson: `${SITE_ORIGIN}/data/new-badges.json`,
      templatesSearchTemplate: `${SITE_ORIGIN}/templates/?q={query}`,
      templatesUi: `${SITE_ORIGIN}/templates/`,
      componentsUi: `${SITE_ORIGIN}/components/`,
      visualStudioUi: `${SITE_ORIGIN}/labs/?mode=studio`,
      componentsShelfUi: `${SITE_ORIGIN}/labs/`,
      studioToolsUi: `${SITE_ORIGIN}/tools/`,
      sponsorsUi: `${SITE_ORIGIN}/sponsors/`,
      ogImage: `${SITE_ORIGIN}/og-image.png`,
    },
    counts: {
      templates: tplCount,
      htmlTemplates: htmlCount,
      industries: indCount,
      components: compCount,
      componentCategories: catCount,
      componentPacks: packCount,
      componentPackModules: packModCount,
      studioTools: toolCount,
      mcpTools: 6,
    },
    mcp: {
      transport: 'stdio',
      entryPoint: 'mcp/server.js',
      npmScript: 'npm run mcp:start',
      tools: [
        'search_templates',
        'get_template_code',
        'list_component_taxonomy',
        'search_components',
        'recommend_portfolio_stack',
        'get_agent_kit_item',
      ],
    },
  };

  // 5. robots.txt welcoming search engines and AI answer engines while blocking /admin/
  const allowedBots = [
    '*',
    'Googlebot',
    'Bingbot',
    'DuckDuckBot',
    'Applebot',
    'Applebot-Extended',
    'Google-Extended',
    'GPTBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'ClaudeBot',
    'Claude-SearchBot',
    'anthropic-ai',
    'PerplexityBot',
    'Perplexity-User',
  ];
  const robotsTxt =
    allowedBots
      .map((bot) => `User-agent: ${bot}\nAllow: /\nDisallow: /admin/`)
      .join('\n\n') +
    `\n\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n# LLM & AI Agent Reference: ${SITE_ORIGIN}/llms.txt\n# Full AI Knowledge Base: ${SITE_ORIGIN}/llms-full.txt\n# Agent Capability Manifest: ${SITE_ORIGIN}/.well-known/agent.json\n`;

  // 6. Clean XML sitemap (indexable HTML pages only; /admin/ strictly excluded)
  const routes = [
    { path: '/', changefreq: 'weekly', priority: '1.0' },
    { path: '/templates/', changefreq: 'daily', priority: '0.95' },
    { path: '/labs/', changefreq: 'weekly', priority: '0.95' },
    { path: '/components/', changefreq: 'weekly', priority: '0.90' },
    { path: '/tools/', changefreq: 'monthly', priority: '0.90' },
    { path: '/guide/', changefreq: 'monthly', priority: '0.90' },
    { path: '/agent-kit/', changefreq: 'monthly', priority: '0.85' },
    { path: '/sponsors/', changefreq: 'monthly', priority: '0.80' },
    { path: '/info/', changefreq: 'weekly', priority: '0.75' },
    { path: '/terms/', changefreq: 'yearly', priority: '0.60' },
  ];

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${SITE_ORIGIN}${r.path}</loc>
    <lastmod>${lastModDate}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  // 7. Post-baseline new-badges.json ledger for Effects Shelf & runtime consumers
  const postBaselineEntities = {};
  for (const [key, dateStr] of Object.entries(timestamps)) {
    if (typeof dateStr === 'string' && dateStr > badgePolicy.baselineEpoch) {
      postBaselineEntities[key] = dateStr;
    }
  }
  const newBadgesPayload = {
    baselineEpoch: badgePolicy.baselineEpoch,
    freshnessWindowDays: badgePolicy.freshnessWindowDays,
    maxVisibleBadgesPerView: badgePolicy.maxVisibleBadgesPerView,
    baselineComponentTotal: badgePolicy.baselineCounts?.components || 7357,
    postBaselineEntities,
  };

  const outputs = [
    [path.join(publicDir, 'llms.txt'), llmsTxt],
    [path.join(publicDir, 'llms-full.txt'), llmsFullTxt],
    [path.join(publicDir, '.well-known', 'agent.json'), JSON.stringify(agentJson, null, 2) + '\n'],
    [path.join(publicDir, 'data', 'components-index.json'), JSON.stringify(componentsIndexJson, null, 2) + '\n'],
    [path.join(publicDir, 'robots.txt'), robotsTxt],
    [path.join(publicDir, 'sitemap.xml'), sitemapXml],
    [path.join(publicDir, 'data', 'new-badges.json'), JSON.stringify(newBadgesPayload, null, 2) + '\n'],
  ];

  for (const [dest, content] of outputs) {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, content, 'utf8');
  }

  console.log(
    `Compiled SEO/AEO/GEO discovery files: llms.txt, llms-full.txt (${(Buffer.byteLength(llmsFullTxt) / 1024).toFixed(1)} KB), .well-known/agent.json, data/components-index.json, robots.txt, sitemap.xml, data/new-badges.json.`
  );
}

if (require.main === module) {
  buildAiDiscovery();
}

module.exports = { buildAiDiscovery };

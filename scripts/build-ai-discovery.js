/**
 * build-ai-discovery.js
 * Deterministically compiles AI agent & search discovery artifacts from centralized registry data:
 *   - showcase/public/llms.txt              (llmstxt.org summary index)
 *   - showcase/public/llms-full.txt         (complete LLM & coding-agent reference manual)
 *   - showcase/public/.well-known/agent.json (machine-readable agent & MCP capability manifest)
 *   - showcase/public/robots.txt            (explicit search & AI crawler allowlist)
 *   - showcase/public/sitemap.xml           (static route & LLM index sitemap)
 *   - showcase/public/data/new-badges.json  (post-baseline entity ledger for Effects Shelf & UI)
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

  const tplCount = stats.templateCount;
  const indCount = stats.industryCount;
  const compCount = compMeta.totalPieces;
  const catCount = compMeta.categoryCount;
  const packCount = compReg.packCount;
  const packModCount = compReg.packModuleCount;
  const toolCount = toolsReg.count;
  const lastModDate = stats.latestRegisteredAt || badgePolicy.baselineEpoch;

  const industriesLine = (stats.categoriesMeta || [])
    .map((c) => `- **${c.label}** (\`${c.id}\`): ${c.count} live templates`)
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

  // 1. Concise /llms.txt (llmstxt.org specification)
  const llmsTxt = `# Portfolio Builder

> Open-source directory of ${tplCount} live deployed portfolio websites across ${indCount} industries, paired with ${compCount.toLocaleString('en-US')} interactive UI components, a no-code drag-and-drop Visual Page Studio with standalone \`blob:\` live tab preview and 6-framework code export, ${toolCount} browser frontend generators, and a zero-dependency stdio MCP server.

- Live platform: ${SITE_ORIGIN}
- Full AI reference manual: ${SITE_ORIGIN}/llms-full.txt
- Machine-readable agent manifest: ${SITE_ORIGIN}/.well-known/agent.json
- Live JSON template catalog: ${SITE_ORIGIN}/data/templates-catalog.json
- GitHub repository (MIT License): ${GITHUB_REPO}

## Primary Platform Pages

- [Home](${SITE_ORIGIN}/): Live interactive portfolio stage, instant typo-tolerant semantic search, 3-era moving template wall, and open sponsor slots.
- [Templates Directory](${SITE_ORIGIN}/templates/): Browse, filter, and live-preview all ${tplCount} deployed templates by industry, visual style, color palette, role, and stack, or send any template straight into Visual Page Studio.
- [Component Labs & Visual Page Studio](${SITE_ORIGIN}/labs/): Two focused workspaces: (1) **Browse Components** (${compCount.toLocaleString('en-US')} live CSS/JS components across ${catCount} categories and ${packCount} packs) and (2) **Visual Page Studio** (import sections from any of the ${tplCount} templates, drag-and-drop reorder, click text/colors/spacing to edit without coding, preview in a synced standalone \`blob:\` browser tab, or edit/export code in HTML, Split HTML/CSS/JS, Tailwind, React TSX/JSX, Next.js, Vue 3, and Svelte).
- [Browser Studio Tools](${SITE_ORIGIN}/tools/): ${toolCount} self-contained browser generators (Shape Forge SVG, Refract GLSL Shaders, Fluid Type Lab, Spring & Easing Editor, Bento Blueprint, Foley WebAudio Kit, Tabstop ARIA Kit).
- [Platform & Component Guide](${SITE_ORIGIN}/guide/): Plain-language step-by-step instructions for non-coders, frontend developers, and AI coding assistants.
- [Agent Kit & MCP Server](${SITE_ORIGIN}/agent-kit/): Connect Claude Code, Gemini CLI, ChatGPT/Codex, Cursor, or Antigravity to Portfolio Builder via \`mcp/server.js\` (6 MCP tools, design skills, prompts, and stack recipes).
- [Sponsors](${SITE_ORIGIN}/sponsors/): Transparent open sponsorship tiers (Founding Partner, Ecosystem Sponsor, Community Backer) supporting free multi-shard template hosting.
- [Architecture & Shards](${SITE_ORIGIN}/info/): Live telemetry across GitHub Pages, Cloudflare Pages, Vercel, Netlify, and Firebase Hosting shards.
- [Terms & Attribution](${SITE_ORIGIN}/terms/): Educational use notice, contributor ownership retention, MIT license terms, and attribution workflow.
`;

  // 2. Comprehensive /llms-full.txt for ChatGPT, Gemini, Claude, Perplexity, and coding agents
  const llmsFullTxt = `# Portfolio Builder: Complete Platform, Component & AI Agent Reference

Website: ${SITE_ORIGIN}
Repository: ${GITHUB_REPO}
License: MIT
Catalog Checksum: ${stats.checksum}
Inventory: ${tplCount} live portfolio templates | ${indCount} industries | ${compCount.toLocaleString('en-US')} UI components | ${packCount} component packs (${packModCount} modules) | ${toolCount} browser studio tools | 6 stdio MCP tools

---

## 1. What Portfolio Builder Is and Who It Serves

Portfolio Builder is a free, open-source web design, portfolio, and frontend component platform hosted across multi-provider static and SSR shards. It serves three audiences simultaneously:

1. **Non-Coders, Students, Freelancers & Creators:** Pick any of ${tplCount} live portfolio websites or mix individual sections (navigation bars, heroes, project galleries, testimonials, pricing tables, contact footers) from multiple templates inside **Visual Page Studio** (\`${SITE_ORIGIN}/labs/?mode=studio\`). Reorder sections by drag-and-drop, click directly on any heading, paragraph, button, or image on the live canvas to change text, links, colors, fonts, spacing, and corner radius visually without writing code, test the full site in a standalone \`blob:\` browser tab, and download ready-to-publish files.
2. **Frontend Engineers & Designers:** Inspect live deployed DOM/CSS across ${tplCount} templates, tune ${compCount.toLocaleString('en-US')} isolated UI effects and ${toolCount} browser generators (parametric SVG, GLSL shaders, fluid \`clamp()\` typography, spring physics, CSS Subgrid bento layouts, Web Audio UI foley, ARIA keyboard widgets), edit raw HTML/CSS/JS bi-directionally, and compile clean source code for **Standalone HTML**, **Split HTML/CSS/JS**, **Tailwind CSS**, **React (TSX/JSX)**, **Next.js App Router**, **Vue 3 (\`.vue\`)**, or **Svelte (\`.svelte\`)**.
3. **AI Assistants & Coding Agents (Gemini, ChatGPT, Claude, Claude Code, Cursor, Antigravity):** Query the structured catalog JSON (\`${SITE_ORIGIN}/data/templates-catalog.json\`), read this reference file (\`/llms-full.txt\`), or connect locally via the zero-dependency Model Context Protocol server (\`node mcp/server.js\`).

---

## 2. Page-by-Page Guide (How Every Route Works)

### A. Home (\`${SITE_ORIGIN}/\`)
- **Live Hero Stage:** Runs real deployed templates inside a responsive \`Desktop / Tablet / Mobile\` viewport switcher.
- **Zero-Dead-End Search Bar:** Accepts natural descriptions, color palettes, roles, aesthetics, short prefixes (for example \`"y2"\` resolves immediately to \`"y2k"\`), or misspelled queries without ever returning an empty dead-end screen.
- **3-Era Moving Showcase Wall ("See them in action"):** Continuously scrolls three chronological rows (\`Latest releases\`, \`Mid-journey builds\`, \`Classic archive\`) with automatic device-adaptive live \`<iframe>\` previews, \`Shuffle\`, and \`Pause\`.
- **Sponsors Band:** Displays transparent open sponsorship slots supporting open-source hosting.

### B. Templates Directory (\`${SITE_ORIGIN}/templates/\`)
- **Single Clean Marketplace Toolbar:** Search input, quick collection pills (\`All\`, \`Flagship\`, \`3D & WebGL\`, \`Saved\`), \`Filters\` slide-over drawer button, and \`Sort\` menu.
- **Slide-Over Filter Drawer:** Filters templates across ${indCount} industries (searchable A-Z with exact counts), Visual Style, Canonical Role, Tech Stack, Collection, and Page Structure. Active filters appear as removable chips above the grid.
- **Preview & Remix Modal:** Clicking any card opens a full \`Desktop / Tablet / Mobile\` live preview with **Open live URL**, **View source on GitHub**, and **Open in Visual Studio** (\`/labs/?mode=studio&import=<templateId>\`), which extracts that template's sections into the drag-and-drop builder.

### C. Component Labs & Visual Page Studio (\`${SITE_ORIGIN}/labs/\`)
To keep the workspace simple for first-time visitors, \`/labs/\` is organized into **two focused workspaces**:

1. **Browse Components (${compCount.toLocaleString('en-US')} pieces):**
   - Left sidebar organizes ${catCount} categories into 6 clear groups (Text & Typography, Backgrounds & Shaders, Cards & Galleries, Controls & Interface, Page Sections, 3D & Cursors), plus Motion effects, SVG Symbols, and ${packCount} standalone Component Packs.
   - Click any component card to open its interactive Playground: adjust live sliders (accent color, corner radius, animation speed, glow, blur, 3D tilt), copy code, or click **+ Add to Visual Studio** to send that component directly onto your Visual Page Studio canvas.
2. **Visual Page Studio (\`${SITE_ORIGIN}/labs/?mode=studio\`):**
   - **Step 1 (Choose Sections):** Import real \`<nav>\`, \`<header>\`, \`<section>\`, and \`<footer>\` blocks extracted live from any of our ${tplCount} templates (with automatic scoped CSS and resolved asset URLs), or add ready-made portfolio blocks and components from the shelf.
   - **Step 2 (Customize Visually or in Code):** Drag and drop sections to reorder them anywhere on the page. Click any text, heading, badge, button, or image directly inside the canvas to edit copy inline, and use the contextual right-hand inspector to adjust colors, fonts, padding, corner radius, and links without writing code. Developers can toggle **Code View** at any time to edit raw HTML, CSS, and JavaScript directly.
   - **Step 3 (Test in Standalone \`blob:\` Tab & Export in 6 Languages):** Click **Open live blob: tab** to launch the compiled full-screen website in a standalone browser tab (\`blob:https://...\`) synced live via \`BroadcastChannel\`. Click **Export Code** to copy or download the complete build as:
     1. Standalone HTML (\`portfolio.html\`)
     2. Split HTML + CSS + JS (\`index.html\`, \`styles.css\`, \`main.js\`)
     3. Tailwind CSS (\`portfolio-tailwind.html\`)
     4. React (\`PortfolioPage.tsx\` / \`.jsx\`)
     5. Next.js App Router (\`app/page.tsx\` + \`app/portfolio.css\`)
     6. Vue 3 SFC (\`PortfolioPage.vue\`) or Svelte (\`PortfolioPage.svelte\`)

### D. Browser Studio Tools (\`${SITE_ORIGIN}/tools/\`)
Runs ${toolCount} standalone client-side generators directly in the browser (also accessible in 1 click from the top **Studio Tools** mega-menu):
${toolsLine}

### E. Agent Kit & Local MCP Server (\`${SITE_ORIGIN}/agent-kit/\`)
Provides 8 Design Skills, 6 Vertical Prompts, 4 Stack Recipes, and a zero-dependency Node.js stdio MCP server (\`mcp/server.js\`).

Add Portfolio Builder to Claude Code, Cursor, Gemini CLI, or Antigravity MCP settings:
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

### F. Automated "New" Badge Logic
Portfolio Builder uses a strictly scoped, Git-backed creation ledger (\`registry/timestamps.json\` + \`registry/new-badge-policy.json\`):
- Only newly added catalog entities (\`template\`, \`component\`, \`pack\`, \`tool\`) registered after baseline epoch \`${badgePolicy.baselineEpoch}\` via \`git log --diff-filter=A\` qualify for a red \`New\` badge.
- Website UI updates (\`showcase/src/**\`), documentation edits, and bugfixes to existing templates never trigger \`New\` badges.
- Badges automatically expire ${badgePolicy.freshnessWindowDays} days after an item's registration date and cap at ${badgePolicy.maxVisibleBadgesPerView} visible badges per default grid view.

---

## 3. Template Industries (${indCount} Categories, ${tplCount} Total Templates)

${industriesLine}

---

## 4. Component Categories (${catCount} Categories, ${compCount.toLocaleString('en-US')} Total Pieces)

${componentCatsLine}

### Standalone Multi-Stack Component Packs (${packCount} Packs, ${packModCount} Modules)

${packsLine}
`;

  // 3. Structured /.well-known/agent.json
  const agentJson = {
    schemaVersion: '1.0',
    name: 'Portfolio Builder',
    url: SITE_ORIGIN,
    repository: GITHUB_REPO,
    license: 'MIT',
    checksum: stats.checksum,
    updatedAt: lastModDate,
    description: `Open-source directory of ${tplCount} live deployed portfolio templates, ${compCount} interactive CSS/JS UI components, no-code Visual Page Studio with live template section extraction and 6-framework code compiler, ${toolCount} browser frontend tools, and stdio MCP server.`,
    documentation: {
      llmsTxt: `${SITE_ORIGIN}/llms.txt`,
      llmsFullTxt: `${SITE_ORIGIN}/llms-full.txt`,
      humanGuide: `${SITE_ORIGIN}/guide/`,
      agentKit: `${SITE_ORIGIN}/agent-kit/`,
      architecture: `${SITE_ORIGIN}/info/`,
      terms: `${SITE_ORIGIN}/terms/`,
    },
    endpoints: {
      templatesCatalogJson: `${SITE_ORIGIN}/data/templates-catalog.json`,
      newBadgesJson: `${SITE_ORIGIN}/data/new-badges.json`,
      templatesUi: `${SITE_ORIGIN}/templates/`,
      visualStudioUi: `${SITE_ORIGIN}/labs/?mode=studio`,
      componentsShelfUi: `${SITE_ORIGIN}/labs/`,
      studioToolsUi: `${SITE_ORIGIN}/tools/`,
      sponsorsUi: `${SITE_ORIGIN}/sponsors/`,
    },
    counts: {
      templates: tplCount,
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

  // 4. robots.txt welcoming both search engines and AI assistants
  const robotsTxt = `User-agent: *
Allow: /

User-agent: Googlebot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

Sitemap: ${SITE_ORIGIN}/sitemap.xml
# LLM & AI Agent Reference: ${SITE_ORIGIN}/llms.txt
# Full AI Knowledge Base: ${SITE_ORIGIN}/llms-full.txt
`;

  // 5. sitemap.xml
  const routes = [
    { path: '/', priority: '1.0' },
    { path: '/templates/', priority: '0.95' },
    { path: '/labs/', priority: '0.95' },
    { path: '/tools/', priority: '0.90' },
    { path: '/guide/', priority: '0.90' },
    { path: '/agent-kit/', priority: '0.85' },
    { path: '/sponsors/', priority: '0.80' },
    { path: '/info/', priority: '0.75' },
    { path: '/terms/', priority: '0.60' },
    { path: '/llms.txt', priority: '0.85' },
    { path: '/llms-full.txt', priority: '0.85' },
  ];

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${SITE_ORIGIN}${r.path}</loc>
    <lastmod>${lastModDate}</lastmod>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  // 6. Post-baseline new-badges.json ledger for Effects Shelf & runtime consumers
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
    [path.join(publicDir, 'robots.txt'), robotsTxt],
    [path.join(publicDir, 'sitemap.xml'), sitemapXml],
    [path.join(publicDir, 'data', 'new-badges.json'), JSON.stringify(newBadgesPayload, null, 2) + '\n'],
  ];

  for (const [dest, content] of outputs) {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, content, 'utf8');
  }

  console.log(
    `Compiled AI & search discovery files: llms.txt, llms-full.txt (${(Buffer.byteLength(llmsFullTxt) / 1024).toFixed(1)} KB), .well-known/agent.json, robots.txt, sitemap.xml, data/new-badges.json.`
  );
}

if (require.main === module) {
  buildAiDiscovery();
}

module.exports = { buildAiDiscovery };

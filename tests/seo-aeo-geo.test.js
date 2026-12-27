const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const repoRoot = path.resolve(__dirname, '..');
const publicDir = path.join(repoRoot, 'showcase', 'public');
const outDir = path.join(repoRoot, 'showcase', 'out');

const SITE_ORIGIN = 'https://portfoliobuilders.pages.dev';

describe('SEO, AEO & GEO Discovery Artifacts', () => {
  const stats = JSON.parse(
    fs.readFileSync(path.join(repoRoot, 'showcase', 'src', 'data', 'catalog-stats.json'), 'utf8')
  );
  const compMeta = JSON.parse(
    fs.readFileSync(path.join(repoRoot, 'showcase', 'src', 'data', 'components-meta.json'), 'utf8')
  );

  it('publishes valid robots.txt allowing search & AI crawlers while disallowing /admin/', () => {
    const robots = fs.readFileSync(path.join(publicDir, 'robots.txt'), 'utf8');
    for (const bot of [
      'Googlebot',
      'Bingbot',
      'Google-Extended',
      'GPTBot',
      'OAI-SearchBot',
      'ChatGPT-User',
      'ClaudeBot',
      'PerplexityBot',
    ]) {
      assert.ok(robots.includes(`User-agent: ${bot}`), `robots.txt missing ${bot}`);
    }
    assert.ok(robots.includes('Disallow: /admin/'), 'robots.txt must disallow /admin/');
    assert.ok(robots.includes(`Sitemap: ${SITE_ORIGIN}/sitemap.xml`));
    assert.ok(robots.includes(`${SITE_ORIGIN}/llms.txt`));
  });

  it('publishes clean sitemap.xml covering all 10 public routes and excluding /admin/', () => {
    const xml = fs.readFileSync(path.join(publicDir, 'sitemap.xml'), 'utf8');
    assert.ok(xml.startsWith('<?xml version="1.0"'));
    for (const route of [
      '/',
      '/templates/',
      '/labs/',
      '/components/',
      '/tools/',
      '/guide/',
      '/agent-kit/',
      '/sponsors/',
      '/info/',
      '/terms/',
    ]) {
      assert.ok(
        xml.includes(`<loc>${SITE_ORIGIN}${route}</loc>`),
        `sitemap.xml missing ${route}`
      );
    }
    assert.equal(xml.includes('/admin'), false, 'sitemap.xml must never include /admin/');
  });

  it('publishes synchronized llms.txt, llms-full.txt, agent.json, and components-index.json', () => {
    const llms = fs.readFileSync(path.join(publicDir, 'llms.txt'), 'utf8');
    const llmsFull = fs.readFileSync(path.join(publicDir, 'llms-full.txt'), 'utf8');
    const agent = JSON.parse(
      fs.readFileSync(path.join(publicDir, '.well-known', 'agent.json'), 'utf8')
    );
    const compIndex = JSON.parse(
      fs.readFileSync(path.join(publicDir, 'data', 'components-index.json'), 'utf8')
    );

    assert.ok(llms.includes(`${stats.templateCount}`), 'llms.txt must reflect live template count');
    assert.ok(llms.includes('/data/components-index.json'), 'llms.txt must link components-index.json');
    assert.ok(llmsFull.includes('## 1. Quick Answers (AEO & GEO Fact Sheet)'));
    assert.ok(llmsFull.includes('Devon Sato') && llmsFull.includes('Rohan Mehta'));

    assert.equal(agent.counts.templates, stats.templateCount);
    assert.equal(agent.counts.components, compMeta.totalPieces);
    assert.equal(agent.endpoints.componentsIndexJson, `${SITE_ORIGIN}/data/components-index.json`);
    assert.equal(agent.endpoints.ogImage, `${SITE_ORIGIN}/og-image.png`);

    assert.equal(compIndex.totals.components, compMeta.totalPieces);
    assert.equal(compIndex.totals.categories, compMeta.categoryCount);
    assert.ok(Array.isArray(compIndex.categories) && compIndex.categories.length >= 20);
    assert.ok(Array.isArray(compIndex.packs) && compIndex.packs.length >= 10);
  });

  it('includes valid site.webmanifest, 1200x630 og-image.png, and _headers GEO/noindex rules', () => {
    const manifest = JSON.parse(fs.readFileSync(path.join(publicDir, 'site.webmanifest'), 'utf8'));
    assert.equal(manifest.name, 'Portfolio Builder');

    const ogBytes = fs.readFileSync(path.join(publicDir, 'og-image.png'));
    assert.ok(ogBytes.length > 5000, 'og-image.png should be a valid non-empty PNG');
    assert.equal(ogBytes.slice(0, 8).toString('hex'), '89504e470d0a1a0a', 'PNG magic header');
    const width = ogBytes.readUInt32BE(16);
    const height = ogBytes.readUInt32BE(20);
    assert.equal(width, 1200);
    assert.equal(height, 630);

    const headers = fs.readFileSync(path.join(publicDir, '_headers'), 'utf8');
    assert.ok(headers.includes('/admin/*') && headers.includes('X-Robots-Tag: noindex, nofollow'));
    assert.ok(headers.includes('rel="alternate"; type="text/plain"'));
  });

  it('verifies built static HTML routes carry canonical, OG, Twitter, JSON-LD, and admin noindex', () => {
    if (!fs.existsSync(path.join(outDir, 'index.html'))) {
      return; // Skip static export inspection when showcase/out has not been built yet
    }

    const publicRoutes = [
      { file: 'index.html', canonical: `${SITE_ORIGIN}/`, requiredSchema: 'FAQPage' },
      { file: 'templates/index.html', canonical: `${SITE_ORIGIN}/templates/`, requiredSchema: 'Dataset' },
      { file: 'labs/index.html', canonical: `${SITE_ORIGIN}/labs/`, requiredSchema: 'HowTo' },
      { file: 'components/index.html', canonical: `${SITE_ORIGIN}/components/`, requiredSchema: 'CollectionPage' },
      { file: 'tools/index.html', canonical: `${SITE_ORIGIN}/tools/`, requiredSchema: 'ItemList' },
      { file: 'guide/index.html', canonical: `${SITE_ORIGIN}/guide/`, requiredSchema: 'TechArticle' },
      { file: 'agent-kit/index.html', canonical: `${SITE_ORIGIN}/agent-kit/`, requiredSchema: 'SoftwareSourceCode' },
      { file: 'sponsors/index.html', canonical: `${SITE_ORIGIN}/sponsors/`, requiredSchema: 'BreadcrumbList' },
      { file: 'info/index.html', canonical: `${SITE_ORIGIN}/info/`, requiredSchema: 'BreadcrumbList' },
      { file: 'terms/index.html', canonical: `${SITE_ORIGIN}/terms/`, requiredSchema: 'BreadcrumbList' },
    ];

    const seenTitles = new Set();
    for (const r of publicRoutes) {
      const html = fs.readFileSync(path.join(outDir, r.file), 'utf8');
      const titleM = html.match(/<title>([^<]+)<\/title>/i);
      assert.ok(titleM && titleM[1].length >= 15, `${r.file} must have a descriptive <title>`);
      assert.equal(seenTitles.has(titleM[1]), false, `Duplicate title on ${r.file}: ${titleM[1]}`);
      seenTitles.add(titleM[1]);

      assert.ok(
        html.includes(`rel="canonical" href="${r.canonical}"`),
        `${r.file} missing canonical ${r.canonical}`
      );
      assert.ok(html.includes('property="og:image"'), `${r.file} missing og:image`);
      assert.ok(html.includes('name="twitter:card" content="summary_large_image"'), `${r.file} missing twitter:card`);

      const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
      assert.ok(ldBlocks.length >= 2, `${r.file} should include global + page-specific JSON-LD`);
      let foundRequired = false;
      for (const m of ldBlocks) {
        const parsed = JSON.parse(m[1]);
        const str = JSON.stringify(parsed);
        if (str.includes(`"${r.requiredSchema}"`)) foundRequired = true;
      }
      assert.ok(foundRequired, `${r.file} missing JSON-LD type ${r.requiredSchema}`);
    }

    const adminHtml = fs.readFileSync(path.join(outDir, 'admin', 'index.html'), 'utf8');
    assert.ok(
      adminHtml.includes('name="robots" content="noindex, nofollow'),
      'admin/index.html must carry robots noindex, nofollow'
    );
  });
});

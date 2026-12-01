/**
 * init-community-template.js
 * Guided CLI scaffolder for external contributors submitting self-hosted portfolios
 * under Track 1 (merged code in templates/) or Track 2 (manifest in registry/community/).
 * Auto-probes the contributor's liveUrl to detect HTTP health and iframe embeddability.
 *
 * Usage:
 *   npm run community:init
 *   node scripts/init-community-template.js --track 2 --id my-slug --name "Minimal Studio" \
 *     --category creative --role architect --framework nextjs --rendering ssr \
 *     --provider vercel --live https://example.vercel.app \
 *     --repo https://github.com/handle/repo --handle handle --author "Name" --license MIT
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const repoRoot = path.resolve(__dirname, '..');
const rolesPath = path.join(repoRoot, 'registry', 'roles.json');
const rolesRegistry = JSON.parse(fs.readFileSync(rolesPath, 'utf8'));

function parseArgs(argv) {
  const map = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith('--')) {
      const key = argv[i].slice(2);
      const next = argv[i + 1];
      if (next && !next.startsWith('--')) {
        map[key] = next;
        i++;
      } else {
        map[key] = 'true';
      }
    }
  }
  return map;
}

async function probeLiveUrl(url) {
  try {
    const res = await fetch(url, {
      method: 'GET',
      redirect: 'follow',
      signal: AbortSignal.timeout(8000),
      headers: { 'User-Agent': 'PortfolioBuilder-Onboarding/1.0' },
    });
    const xfo = (res.headers.get('x-frame-options') || '').toUpperCase();
    const csp = res.headers.get('content-security-policy') || '';
    const fa = csp.match(/frame-ancestors\s+([^;]+)/i);
    let embeddable = true;
    if (xfo.includes('DENY') || xfo.includes('SAMEORIGIN')) {
      embeddable = false;
    } else if (fa) {
      const toks = fa[1].trim().toLowerCase().split(/\s+/);
      embeddable = toks.some(
        (t) => t === '*' || t === 'https:' || t === 'https://*.pages.dev' || t === 'https://portfoliobuilders.pages.dev'
      );
    }
    return { reachable: res.status >= 200 && res.status < 300, status: res.status, embeddable };
  } catch {
    return { reachable: false, status: 0, embeddable: false };
  }
}

function ask(rl, promptText, fallback = '') {
  return new Promise((resolve) => {
    const suffix = fallback ? ` [${fallback}]` : '';
    rl.question(`${promptText}${suffix}: `, (ans) => {
      resolve(ans.trim() || fallback);
    });
  });
}

async function main() {
  const flags = parseArgs(process.argv.slice(2));
  const nonInteractive = Boolean(flags.id && flags.live && flags.handle);
  const rl = nonInteractive
    ? null
    : readline.createInterface({ input: process.stdin, output: process.stdout });

  try {
    const track = flags.track || (await ask(rl, 'Submission track (1 = code in repo + your live URL, 2 = manifest-only linking your GitHub repo)', '1'));
    const id = (flags.id || (await ask(rl, 'Unique template slug (lowercase-with-hyphens)'))).toLowerCase();
    const name = flags.name || (await ask(rl, 'Display title (neutral Type + Role name)', id));
    const roleSlug = (flags.role || (await ask(rl, 'Canonical roleSlug from registry/roles.json (e.g. frontend-developer, architect)', 'frontend-developer'))).toLowerCase();
    const regRole = rolesRegistry.roles[roleSlug];
    const defaultCat = regRole?.category || 'technical';
    const category = (flags.category || (await ask(rl, 'Category', defaultCat))).toLowerCase();
    const framework = (flags.framework || (await ask(rl, 'Framework (html, react, vue, nextjs, svelte, astro)', 'nextjs'))).toLowerCase();
    const rendering = (flags.rendering || (await ask(rl, 'Rendering (static, ssr, edge)', framework === 'nextjs' ? 'ssr' : 'static'))).toLowerCase();
    const provider = (flags.provider || (await ask(rl, 'Your hosting provider (vercel, netlify, cloudflare-pages, github-pages, firebase, custom)', 'vercel'))).toLowerCase();
    const liveUrl = flags.live || (await ask(rl, 'Live HTTPS URL (e.g. https://my-template.vercel.app)'));
    const handle = flags.handle || (await ask(rl, 'Your GitHub username (without @)'));
    const authorName = flags.author || (await ask(rl, 'Your display name or studio', handle));
    const authorUrl = flags.url || (rl ? await ask(rl, 'Your personal site or brand URL (optional)', `https://github.com/${handle}`) : `https://github.com/${handle}`);
    const description = flags.description || (rl ? await ask(rl, 'Short 1-sentence description', `${name} template hosted by @${handle}.`) : `${name} template hosted by @${handle}.`);
    const license = flags.license || (track === '2' ? (rl ? await ask(rl, 'Open-source license', 'MIT') : 'MIT') : 'MIT');
    const repoUrl = track === '2' ? (flags.repo || (await ask(rl, 'Public source repository URL (https://github.com/user/repo)'))) : '';

    console.log(`\nProbing ${liveUrl} for HTTP status and iframe framing headers...`);
    const probe = await probeLiveUrl(liveUrl);
    console.log(`  HTTP reachable: ${probe.reachable} (status ${probe.status}), embeddable: ${probe.embeddable}`);

    const stackLabel =
      framework === 'html'
        ? 'HTML/CSS/JS'
        : framework === 'nextjs'
          ? 'Next.js'
          : framework === 'react'
            ? 'React'
            : framework === 'vue'
              ? 'Vue'
              : framework;

    if (track === '2') {
      const destDir = path.join(repoRoot, 'registry', 'community', handle);
      const destFile = path.join(destDir, `${id}.json`);
      fs.mkdirSync(destDir, { recursive: true });
      const manifest = {
        $schema: 'https://portfoliobuilders.dev/schemas/community-manifest-v1.json',
        id,
        name,
        category,
        role: regRole?.label || roleSlug,
        roleSlug,
        framework,
        stack: stackLabel,
        rendering,
        theme: flags.theme || 'Custom Community Theme',
        license,
        libraries: [],
        tags: ['community', framework, category, roleSlug],
        headline: name,
        palette: { bg: '#0b0b0e', fg: '#f4f4f5', accent: '#e7b86b' },
        description,
        source: {
          repository: repoUrl,
        },
        deployment: {
          provider,
          type: 'contributor-hosted',
          shard: 'contributor-external',
          managedBy: 'contributor',
          status: 'active',
          embeddable: probe.embeddable,
          liveUrl,
        },
        contributor: {
          name: authorName,
          github: handle,
          url: authorUrl,
        },
      };
      fs.writeFileSync(destFile, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
      console.log(`\nCreated Track 2 community manifest: ${path.relative(repoRoot, destFile)}`);
    } else {
      const relSource = `templates/${rendering}/${framework}/${category}/${roleSlug}/${id}`;
      const destDir = path.join(repoRoot, relSource);
      fs.mkdirSync(destDir, { recursive: true });
      const tjson = {
        $schema: 'https://portfoliobuilders.dev/schemas/template-v1.json',
        id,
        name,
        category,
        subCategory: regRole?.subCategory || '',
        role: regRole?.label || roleSlug,
        roleSlug,
        framework,
        stack: stackLabel,
        libraries: [],
        theme: flags.theme || 'Custom Community Theme',
        rendering,
        tags: ['community', framework, category, roleSlug],
        description,
        source: {
          path: relSource,
          entry: 'index.html',
        },
        deployment: {
          provider,
          type: 'contributor-hosted',
          shard: 'contributor-external',
          managedBy: 'contributor',
          status: 'active',
          embeddable: probe.embeddable,
          liveUrl,
        },
        customization: {
          enabled: false,
        },
        contributor: {
          name: authorName,
          github: handle,
          url: authorUrl,
        },
      };
      fs.writeFileSync(path.join(destDir, 'template.json'), JSON.stringify(tjson, null, 2) + '\n', 'utf8');
      console.log(`\nCreated Track 1 contributor-hosted metadata: ${relSource}/template.json`);
      console.log(`Copy your source files into ${relSource}/ (omit node_modules and .env files).`);
    }

    console.log('\nNext steps:');
    console.log('  1. npm run validate');
    console.log('  2. npm run catalog:generate');
    console.log('  3. Open a Pull Request to SudiptaSanki/PortfolioBuilder');
  } finally {
    if (rl) rl.close();
  }
}

main();

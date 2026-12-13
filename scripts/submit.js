/**
 * scripts/submit.js
 * Unified Contributor Submission CLI for Portfolio Builder.
 *
 * Subcommands:
 *   node scripts/submit.js template  [flags]  -> scaffolds Core, Track 1, or Track 2 template
 *   node scripts/submit.js component [flags]  -> scaffolds Component Pack (pack.json) or Dev Tool (tool.json)
 *
 * After scaffolding, runs validation, rebuilds the centralized registry, and runs
 * duplicate/similarity analysis on the new submission.
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');
const { execFileSync } = require('child_process');

const repoRoot = path.resolve(__dirname, '..');
const rolesPath = path.join(repoRoot, 'registry', 'roles.json');
const rolesRegistry = JSON.parse(fs.readFileSync(rolesPath, 'utf8'));

function parseArgs(argv) {
  const positional = [];
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token.startsWith('--')) {
      const key = token.slice(2);
      const next = argv[i + 1];
      if (next && !next.startsWith('--')) {
        flags[key] = next;
        i++;
      } else {
        flags[key] = 'true';
      }
    } else {
      positional.push(token);
    }
  }
  return { positional, flags };
}

function ask(rl, promptText, fallback = '') {
  return new Promise((resolve) => {
    if (!rl) return resolve(fallback);
    const suffix = fallback ? ` [${fallback}]` : '';
    rl.question(`${promptText}${suffix}: `, (ans) => {
      resolve(ans.trim() || fallback);
    });
  });
}

function slugify(input) {
  return String(input || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function runNodeScript(relScript, args = []) {
  const full = path.join(repoRoot, relScript);
  execFileSync(process.execPath, [full, ...args], { cwd: repoRoot, stdio: 'inherit' });
}

async function submitTemplate(flags) {
  const nonInteractive = Boolean(flags.id && (flags.track === 'core' || (flags.live && flags.handle)));
  const rl = nonInteractive
    ? null
    : readline.createInterface({ input: process.stdin, output: process.stdout });

  try {
    const track = (
      flags.track ||
      (await ask(
        rl,
        'Track (core = shared static HTML/CSS/JS, 1 = code in repo + your live URL, 2 = manifest-only linking your repo)',
        'core'
      ))
    ).toLowerCase();

    if (track === '1' || track === '2') {
      if (rl) rl.close();
      const forward = ['--track', track];
      for (const [k, v] of Object.entries(flags)) {
        if (k === 'track' || k === 'skip-checks') continue;
        forward.push(`--${k}`);
        if (v !== 'true') forward.push(String(v));
      }
      runNodeScript('scripts/init-community-template.js', forward);
      if (flags['skip-checks'] !== 'true') {
        runNodeScript('scripts/validate-templates.js');
        runNodeScript('scripts/build-registry.js');
        if (flags.id) {
          runNodeScript('scripts/check-duplicates.js', ['--target', slugify(flags.id)]);
        }
      }
      return;
    }

    const id = slugify(flags.id || (await ask(rl, 'Unique template slug (kebab-case)')));
    if (!id) throw new Error('Template id is required.');

    const name = flags.name || (await ask(rl, 'Display title (neutral Type + Role)', id));
    const roleSlug = slugify(
      flags.role || (await ask(rl, 'Canonical roleSlug from registry/roles.json', 'frontend-developer'))
    );
    const regRole = rolesRegistry.roles[roleSlug];
    if (!regRole) {
      throw new Error(`Role '${roleSlug}' is not registered in registry/roles.json. Add it first or choose an existing roleSlug.`);
    }

    const category = slugify(flags.category || regRole.category || (await ask(rl, 'Category', 'technical')));
    const framework = slugify(flags.framework || (await ask(rl, 'Framework (html, react, vue, nextjs)', 'html')));
    const rendering = slugify(
      flags.rendering || (await ask(rl, 'Rendering (static, ssr)', framework === 'nextjs' ? 'ssr' : 'static'))
    );
    const handle = flags.handle || (await ask(rl, 'Your GitHub username', 'contributor'));
    const authorName = flags.author || (await ask(rl, 'Your display name or studio', handle));
    const theme = flags.theme || (await ask(rl, 'Visual theme style (e.g. Minimal Editorial Dark)', 'Editorial Dark'));
    const description =
      flags.description ||
      (await ask(rl, 'Short one-sentence description', `${name} portfolio template for ${regRole.label}.`));

    const relSource = `templates/${rendering}/${framework}/${category}/${roleSlug}/${id}`;
    const destDir = path.join(repoRoot, relSource);
    if (fs.existsSync(destDir) && flags.force !== 'true') {
      throw new Error(`Directory already exists: ${relSource}. Pass --force to overwrite scaffold.`);
    }
    fs.mkdirSync(destDir, { recursive: true });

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

    const shard =
      framework === 'nextjs'
        ? 'vercel-runtime-01'
        : framework === 'vue' || framework === 'react'
          ? 'netlify-static-01'
          : 'github-pages-01';

    const provider =
      shard === 'vercel-runtime-01'
        ? 'vercel'
        : shard === 'netlify-static-01'
          ? 'netlify'
          : 'github-pages';

    const liveUrl =
      shard === 'github-pages-01'
        ? `https://sudiptasanki.github.io/PortfolioBuilder/${category}/${roleSlug}/${id}/index.html`
        : shard === 'vercel-runtime-01'
          ? `https://portfolio4builders.vercel.app/${category}/${roleSlug}/${id}/`
          : `https://portfolio4builders.netlify.app/${category}/${roleSlug}/${id}/`;

    const templateJson = {
      $schema: 'https://portfoliobuilders.dev/schemas/template-v1.json',
      id,
      name,
      category,
      subCategory: regRole.subCategory || '',
      role: regRole.label || roleSlug,
      roleSlug,
      framework,
      stack: stackLabel,
      libraries: [],
      theme,
      rendering,
      tags: ['core', framework, category, roleSlug],
      description,
      registeredAt: todayIso(),
      source: {
        path: relSource,
        entry: 'index.html',
      },
      deployment: {
        provider,
        type: shard === 'vercel-runtime-01' ? 'ssr-runtime' : 'shared-static',
        shard,
        managedBy: 'core',
        status: 'active',
        embeddable: true,
        liveUrl,
      },
      customization: {
        enabled: true,
      },
      contributor: {
        name: authorName,
        github: handle,
        url: `https://github.com/${handle}`,
      },
    };

    fs.writeFileSync(path.join(destDir, 'template.json'), JSON.stringify(templateJson, null, 2) + '\n', 'utf8');

    const indexPath = path.join(destDir, 'index.html');
    if (!fs.existsSync(indexPath)) {
      fs.writeFileSync(
        indexPath,
        `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${name}</title>
  <link rel="stylesheet" href="./style.css" />
</head>
<body>
  <main class="container">
    <header class="hero">
      <p class="role">${regRole.label}</p>
      <h1>${name}</h1>
      <p class="lead">${description}</p>
    </header>
  </main>
  <script src="./script.js"></script>
</body>
</html>
`,
        'utf8'
      );
    }

    const cssPath = path.join(destDir, 'style.css');
    if (!fs.existsSync(cssPath)) {
      fs.writeFileSync(
        cssPath,
        `:root {
  --bg: #0b0c10;
  --fg: #f4f4f6;
  --muted: #a1a1aa;
  --accent: #e5b869;
}

* { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100vh;
  background: var(--bg);
  color: var(--fg);
  font-family: system-ui, -apple-system, sans-serif;
}
.container {
  max-width: 960px;
  margin: 0 auto;
  padding: 4rem 1.5rem;
}
.role { color: var(--accent); font-size: 0.875rem; margin: 0 0 0.75rem; }
.lead { color: var(--muted); max-width: 58ch; line-height: 1.6; }
`,
        'utf8'
      );
    }

    const jsPath = path.join(destDir, 'script.js');
    if (!fs.existsSync(jsPath)) {
      fs.writeFileSync(jsPath, `// Interactive enhancements for ${name}\n`, 'utf8');
    }

    console.log(`\nScaffolded core template at: ${relSource}/`);
    console.log('Files created: template.json, index.html, style.css, script.js');

    if (flags['skip-checks'] !== 'true') {
      console.log('\nRunning validation, registry build, and duplicate check...');
      runNodeScript('scripts/validate-templates.js');
      runNodeScript('scripts/build-registry.js');
      runNodeScript('scripts/check-duplicates.js', ['--target', id, '--no-ai']);
    }

    console.log('\nNext steps:');
    console.log(`  1. Customize ${relSource}/ with your original layout and assets.`);
    console.log('  2. Run: npm run validate:all');
    console.log('  3. Commit on a feature/* branch and open a PR targeting develop.');
  } finally {
    if (rl) rl.close();
  }
}

async function submitComponent(flags) {
  const nonInteractive = Boolean(flags.id && flags.name);
  const rl = nonInteractive
    ? null
    : readline.createInterface({ input: process.stdin, output: process.stdout });

  try {
    const kind = (
      flags.kind ||
      (await ask(rl, 'Submission kind (pack = component pack in component-packs/, tool = dev tool in dev-tools/)', 'pack'))
    ).toLowerCase();

    const id = slugify(flags.id || (await ask(rl, 'Unique kebab-case slug')));
    if (!id) throw new Error('Component/tool slug is required.');

    const name = flags.name || (await ask(rl, 'Display name', id));
    const handle = flags.handle || (await ask(rl, 'Your GitHub username', 'contributor'));
    const authorName = flags.author || (await ask(rl, 'Your display name', handle));

    if (kind === 'tool') {
      const tag = flags.tag || (await ask(rl, 'Category tag (e.g. CSS Layout, Color, Motion)', 'Frontend Utility'));
      const description =
        flags.description ||
        (await ask(rl, 'Short one-sentence description', `${name} interactive browser utility.`));

      const relDir = `showcase/public/dev-tools/${id}`;
      const destDir = path.join(repoRoot, relDir);
      fs.mkdirSync(destDir, { recursive: true });

      const toolJson = {
        id,
        name,
        tag,
        badge: 'Zero-build · Browser',
        description,
        entry: 'index.html',
        order: Number(flags.order) || 90,
        registeredAt: todayIso(),
        contributor: { name: authorName, github: handle },
      };
      fs.writeFileSync(path.join(destDir, 'tool.json'), JSON.stringify(toolJson, null, 2) + '\n', 'utf8');

      const indexPath = path.join(destDir, 'index.html');
      if (!fs.existsSync(indexPath)) {
        fs.writeFileSync(
          indexPath,
          `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${name}</title>
</head>
<body style="margin:0;background:#09090b;color:#f4f4f5;font-family:system-ui,sans-serif;padding:2rem;">
  <h1>${name}</h1>
  <p>${description}</p>
</body>
</html>
`,
          'utf8'
        );
      }
      console.log(`\nScaffolded browser tool at: ${relDir}/`);
    } else {
      const packKind = flags['pack-kind'] || (await ask(rl, 'Pack kind (multi-stack or es-modules)', 'multi-stack'));
      const moduleCount = Number(flags['module-count'] || (await ask(rl, 'Number of component modules', '12'))) || 1;
      const tagline = flags.tagline || (await ask(rl, 'Short tagline', `${moduleCount} reusable interactive UI modules.`));
      const detail =
        flags.detail ||
        (await ask(rl, 'One-sentence summary', `${name} standalone component pack with interactive previews.`));
      const stacksRaw =
        flags.stacks ||
        (await ask(
          rl,
          'Supported stacks (comma-separated)',
          packKind === 'es-modules' ? 'ES Modules, Vanilla JS, CSS' : 'HTML/CSS/JS, React, Vue'
        ));
      const stacks = stacksRaw.split(',').map((s) => s.trim()).filter(Boolean);

      const relDir = `showcase/public/component-packs/${id}`;
      const destDir = path.join(repoRoot, relDir);
      fs.mkdirSync(destDir, { recursive: true });

      const packJson = {
        id,
        name,
        badge: `${moduleCount} Modules · ${packKind === 'es-modules' ? 'ES Modules' : 'Multi-Stack'}`,
        kind: packKind,
        tagline,
        detail,
        entry: 'index.html',
        moduleCount,
        stacks,
        tags: ['component-pack', packKind],
        order: Number(flags.order) || 90,
        registeredAt: todayIso(),
        contributor: { name: authorName, github: handle },
      };
      fs.writeFileSync(path.join(destDir, 'pack.json'), JSON.stringify(packJson, null, 2) + '\n', 'utf8');

      const indexPath = path.join(destDir, 'index.html');
      if (!fs.existsSync(indexPath)) {
        fs.writeFileSync(
          indexPath,
          `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${name}</title>
</head>
<body style="margin:0;background:#09090b;color:#f4f4f5;font-family:system-ui,sans-serif;padding:2rem;">
  <h1>${name}</h1>
  <p>${detail}</p>
</body>
</html>
`,
          'utf8'
        );
      }
      console.log(`\nScaffolded component pack at: ${relDir}/`);
    }

    if (flags['skip-checks'] !== 'true') {
      console.log('\nRunning component validation and registry build...');
      runNodeScript('scripts/validate-components.js');
      runNodeScript('scripts/build-registry.js');
    }

    console.log('\nNext steps:');
    console.log('  1. Implement your interactive modules in index.html using relative paths.');
    console.log('  2. Run: npm run validate:all');
    console.log('  3. Commit on a feature/* branch and open a PR targeting develop.');
  } finally {
    if (rl) rl.close();
  }
}

async function main() {
  const { positional, flags } = parseArgs(process.argv.slice(2));
  const sub = (positional[0] || '').toLowerCase();

  if (sub === 'template') {
    await submitTemplate(flags);
  } else if (sub === 'component' || sub === 'pack' || sub === 'tool') {
    if (sub === 'tool' && !flags.kind) flags.kind = 'tool';
    await submitComponent(flags);
  } else {
    console.log('Usage:');
    console.log('  npm run submit:template  [-- --track core|1|2 --id <slug> --name "<Title>" --role <roleSlug>]');
    console.log('  npm run submit:component [-- --kind pack|tool --id <slug> --name "<Name>" --module-count <n>]');
    process.exit(sub ? 1 : 0);
  }
}

main().catch((err) => {
  console.error(`\nSubmission error: ${err.message}`);
  process.exit(1);
});

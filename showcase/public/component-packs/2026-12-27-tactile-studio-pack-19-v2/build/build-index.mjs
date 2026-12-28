/* Builds index.json and one standalone modules/{slug}.json per module.
   Run from the pack root:
   node --experimental-default-type=module build/build-index.mjs
*/

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { components, groups } = await import(path.join(root, 'src/registry.js'));

const EXPECTED = 24;
const PER_GROUP = 6;
const STACK_KEYS = ['htmlCssJs', 'tailwind', 'react'];
const problems = [];
const slugs = new Set();

if (components.length !== EXPECTED) problems.push('expected ' + EXPECTED + ' modules, found ' + components.length);
if (groups.length !== 4) problems.push('expected 4 groups, found ' + groups.length);

const modulesDir = path.join(root, 'modules');
fs.mkdirSync(modulesDir, { recursive: true });
/* remove stale module records so modules/ always mirrors the registry */
for (const existing of fs.readdirSync(modulesDir)) {
  if (existing.endsWith('.json')) fs.unlinkSync(path.join(modulesDir, existing));
}

const entries = components.map((mod, index) => {
  const meta = mod.meta || {};
  const code = mod.code || {};
  for (const key of ['slug', 'name', 'group', 'use', 'pairing', 'blurb', 'hint', 'keyboard', 'recipe']) {
    if (!meta[key]) problems.push('missing meta.' + key + ' at index ' + index);
  }
  if (slugs.has(meta.slug)) problems.push('duplicate slug ' + meta.slug);
  slugs.add(meta.slug);

  STACK_KEYS.forEach((key) => {
    if (typeof code[key] !== 'string' || code[key].trim().length < 400) {
      problems.push(meta.slug + ' has an empty or thin ' + key);
    }
  });

  const record = {
    pack: 'tactile-studio-pack-19-v2',
    slug: meta.slug,
    name: meta.name,
    group: meta.group,
    use: meta.use,
    pairing: meta.pairing,
    summary: meta.blurb,
    hint: meta.hint,
    keyboard: meta.keyboard,
    recipe: meta.recipe,
    source: 'src/modules/' + meta.slug + '.js',
    dependencies: 0,
    stacks: {
      html_css_js: code.htmlCssJs,
      tailwind: code.tailwind,
      react_jsx: code.react
    }
  };

  const file = path.join(modulesDir, meta.slug + '.json');
  fs.writeFileSync(file, JSON.stringify(record, null, 2) + '\n');

  return {
    order: index + 1,
    id: meta.slug,
    slug: meta.slug,
    name: meta.name,
    group: meta.group,
    use: meta.use,
    pairing: meta.pairing,
    summary: meta.blurb,
    hint: meta.hint,
    keyboard: meta.keyboard,
    recipe: meta.recipe,
    module: 'modules/' + meta.slug + '.json',
    source: 'src/modules/' + meta.slug + '.js',
    stacks: ['HTML + CSS + Vanilla JS', 'Tailwind', 'React / JSX'],
    code: {
      html: code.html,
      css: code.css,
      js: code.js,
      htmlCssJs: code.htmlCssJs,
      tailwind: code.tailwind,
      react: code.react
    }
  };
});

groups.forEach((group) => {
  const count = entries.filter((entry) => entry.group === group.name).length;
  if (count !== PER_GROUP) problems.push('group ' + group.name + ' has ' + count + ' modules, expected ' + PER_GROUP);
});

const sizes = entries.map((entry) => entry.code.htmlCssJs.length).sort((a, b) => a - b);
const mid = sizes.length % 2 ? [sizes[(sizes.length - 1) / 2]] : [sizes[sizes.length / 2 - 1], sizes[sizes.length / 2]];
const medianChars = (mid[0] + (mid[1] || 0)) / mid.length;

const manifest = {
  pack: 'tactile-studio-pack-19-v2',
  title: 'Tactile Studio — Production Edition · Component Pack 19 v2 · 24 components',
  version: '2.0.0',
  built: new Date().toISOString(),
  count: entries.length,
  stacks: ['HTML + CSS + Vanilla JS', 'Tailwind', 'React / JSX'],
  dependencies: 0,
  audio: false,
  palette: { base: '#0F1318', panel: '#151B22', border: '#252C36', ink: '#E6EDF3', mute: '#94A3B8', active: '#2DD4BF', activeDeep: '#0F766E' },
  medianHtmlCssJsChars: Math.round(medianChars),
  groups: groups.map((group) => ({
    id: group.id,
    name: group.name,
    note: group.note,
    slugs: entries.filter((entry) => entry.group === group.name).map((entry) => entry.slug)
  })),
  components: entries
};

if (problems.length) {
  console.error('MANIFEST PROBLEMS');
  problems.forEach((problem) => console.error(' - ' + problem));
  process.exitCode = 1;
}

fs.writeFileSync(path.join(root, 'index.json'), JSON.stringify(manifest, null, 2) + '\n');
const bytes = fs.statSync(path.join(root, 'index.json')).size;
const moduleFiles = fs.readdirSync(modulesDir).filter((file) => file.endsWith('.json'));
const moduleBytes = moduleFiles.reduce((sum, file) => sum + fs.statSync(path.join(modulesDir, file)).size, 0);
console.log('index.json written:', entries.length, 'modules,', (bytes / 1024).toFixed(1), 'KB');
console.log('modules/ written:', moduleFiles.length, 'files,', (moduleBytes / 1024).toFixed(1), 'KB');
console.log('median htmlCssJs snippet:', Math.round(medianChars), 'chars (~' + (medianChars / 1024).toFixed(1) + ' KB unminified)');

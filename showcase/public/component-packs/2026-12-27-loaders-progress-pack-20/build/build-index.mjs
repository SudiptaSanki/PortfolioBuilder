/* Builds index.json and one standalone modules/{slug}.json per module.
   Run from the pack root:
   node --experimental-default-type=module build/build-index.mjs
*/

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { components, groups } = await import(path.join(root, 'src/registry.js'));

const PACK = 'loaders-progress-pack-20';
const EXPECTED = 20;
const PER_GROUP = 5;
const STACK_KEYS = ['htmlCssJs', 'tailwind', 'react'];
const REQUIRED = [
  'bouncing-ball', 'spinner-arc', 'bouncing-dots', 'pulse-rings', 'indeterminate-bar',
  'skeleton-shimmer', 'orbit', 'equalizer-bars', 'square-morph', 'liquid-fill',
  'dot-grid-wave', 'infinity-trail', 'flipping-square', 'gradient-ring', 'typing-dots',
  'spoke-spinner', 'percent-bar', 'chasing-squares', 'text-shimmer', 'battery-charge'
];
const problems = [];
const slugs = new Set();

if (components.length !== EXPECTED) problems.push('expected ' + EXPECTED + ' modules, found ' + components.length);
if (groups.length !== 4) problems.push('expected 4 families, found ' + groups.length);

const familyByName = Object.fromEntries(groups.map((group) => [group.name, group]));
const moduleDir = path.join(root, 'modules');
fs.mkdirSync(moduleDir, { recursive: true });
for (const existing of fs.readdirSync(moduleDir)) {
  if (existing.endsWith('.json')) fs.unlinkSync(path.join(moduleDir, existing));
}

const entries = components.map((mod, index) => {
  const meta = mod.meta || {};
  const code = mod.code || {};
  for (const key of ['slug', 'name', 'family', 'use', 'pairing', 'blurb', 'hint', 'keyboard', 'recipe', 'aria']) {
    if (!meta[key]) problems.push('missing meta.' + key + ' at index ' + index);
  }
  if (slugs.has(meta.slug)) problems.push('duplicate slug ' + meta.slug);
  slugs.add(meta.slug);
  const family = familyByName[meta.family];
  if (!family) problems.push(meta.slug + ' has unknown family ' + meta.family);

  STACK_KEYS.forEach((key) => {
    if (typeof code[key] !== 'string' || code[key].trim().length < 400) {
      problems.push(meta.slug + ' has an empty or thin ' + key);
    }
  });

  const sizeBytes = {
    html: Buffer.byteLength(code.htmlCssJs || '', 'utf8'),
    tailwind: Buffer.byteLength(code.tailwind || '', 'utf8'),
    react: Buffer.byteLength(code.react || '', 'utf8')
  };

  const record = {
    pack: PACK,
    slug: meta.slug,
    name: meta.name,
    family: meta.family,
    description: meta.blurb,
    use: meta.use,
    pairing: meta.pairing,
    aria: meta.aria,
    sizeBytes: sizeBytes.html,
    snippetBytes: sizeBytes,
    hint: meta.hint,
    keyboard: meta.keyboard,
    recipe: meta.recipe,
    source: 'src/modules/' + meta.slug + '.js',
    dependencies: 0,
    snippets: {
      html: code.htmlCssJs,
      tailwind: code.tailwind,
      react: code.react
    },
    stacks: {
      html_css_js: code.htmlCssJs,
      tailwind: code.tailwind,
      react_jsx: code.react
    }
  };

  fs.writeFileSync(path.join(moduleDir, meta.slug + '.json'), JSON.stringify(record, null, 2) + '\n');

  return {
    order: index + 1,
    id: meta.slug,
    slug: meta.slug,
    name: meta.name,
    family: meta.family,
    familyId: family ? family.id : '',
    familyShort: family ? family.short : '',
    description: meta.blurb,
    use: meta.use,
    pairing: meta.pairing,
    aria: meta.aria,
    summary: meta.blurb,
    hint: meta.hint,
    keyboard: meta.keyboard,
    recipe: meta.recipe,
    sizeBytes: sizeBytes.html,
    snippetBytes: sizeBytes,
    module: 'modules/' + meta.slug + '.json',
    source: 'src/modules/' + meta.slug + '.js',
    stacks: ['HTML + CSS + Vanilla JS', 'Tailwind', 'React / JSX'],
    snippets: {
      html: code.htmlCssJs,
      tailwind: code.tailwind,
      react: code.react
    },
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

REQUIRED.forEach((slug) => {
  if (!slugs.has(slug)) problems.push('missing required module ' + slug);
});

groups.forEach((group) => {
  const count = entries.filter((entry) => entry.family === group.name).length;
  if (count !== PER_GROUP) problems.push('family ' + group.name + ' has ' + count + ' modules, expected ' + PER_GROUP);
});

const sizes = entries.map((entry) => entry.code.htmlCssJs.length).sort((a, b) => a - b);
const mid = sizes.length % 2 ? [sizes[(sizes.length - 1) / 2]] : [sizes[sizes.length / 2 - 1], sizes[sizes.length / 2]];
const medianChars = (mid[0] + (mid[1] || 0)) / mid.length;

const manifest = {
  pack: PACK,
  title: 'Loader Bench · Component Pack 20 · Loaders & Progress Indicators · 20 modules',
  version: '1.0.0',
  built: new Date().toISOString(),
  count: entries.length,
  families: groups.map((group) => ({
    id: group.id,
    index: group.index,
    name: group.name,
    short: group.short,
    note: group.note,
    slugs: entries.filter((entry) => entry.family === group.name).map((entry) => entry.slug)
  })),
  groups: groups.map((group) => ({
    id: group.id,
    name: group.name,
    note: group.note,
    slugs: entries.filter((entry) => entry.family === group.name).map((entry) => entry.slug)
  })),
  stacks: ['HTML + CSS + Vanilla JS', 'Tailwind', 'React / JSX'],
  dependencies: 0,
  audio: false,
  palette: {
    base: '#0F1216',
    panel: '#161B22',
    border: '#262E3A',
    ink: '#E6EDF3',
    mute: '#94A3B8',
    accent: '#22D3EE',
    secondary: '#34D399',
    amberLow: '#F59E0B'
  },
  medianHtmlCssJsChars: Math.round(medianChars),
  components: entries
};

if (problems.length) {
  console.error('MANIFEST PROBLEMS');
  problems.forEach((problem) => console.error(' - ' + problem));
  process.exitCode = 1;
}

fs.writeFileSync(path.join(root, 'index.json'), JSON.stringify(manifest, null, 2) + '\n');
const bytes = fs.statSync(path.join(root, 'index.json')).size;
const moduleFiles = fs.readdirSync(moduleDir).filter((file) => file.endsWith('.json'));
const moduleBytes = moduleFiles.reduce((sum, file) => sum + fs.statSync(path.join(moduleDir, file)).size, 0);
console.log('index.json written:', entries.length, 'modules,', (bytes / 1024).toFixed(1), 'KB');
console.log('modules/ written:', moduleFiles.length, 'files,', (moduleBytes / 1024).toFixed(1), 'KB');
console.log('median htmlCssJs snippet:', Math.round(medianChars), 'chars (~' + (medianChars / 1024).toFixed(1) + ' KB unminified)');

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

const entries = components.map((mod, index) => {
  const meta = mod.meta || {};
  const code = mod.code || {};
  if (!meta.slug || !meta.name || !meta.group || !meta.blurb) problems.push('incomplete meta at index ' + index);
  if (slugs.has(meta.slug)) problems.push('duplicate slug ' + meta.slug);
  slugs.add(meta.slug);

  STACK_KEYS.forEach((key) => {
    if (typeof code[key] !== 'string' || code[key].trim().length < 400) {
      problems.push(meta.slug + ' has an empty or thin ' + key);
    }
  });

  const record = {
    pack: 'scrolltide-kinetic-pack-17',
    slug: meta.slug,
    name: meta.name,
    group: meta.group,
    summary: meta.blurb,
    hint: meta.hint || '',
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
    summary: meta.blurb,
    hint: meta.hint || '',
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

const manifest = {
  pack: 'scrolltide-kinetic-pack-17',
  title: 'Scrolltide — Liquid, Print & Kinetic UI · 24 components',
  version: '1.0.0',
  built: new Date().toISOString(),
  count: entries.length,
  stacks: ['HTML + CSS + Vanilla JS', 'Tailwind', 'React / JSX'],
  dependencies: 0,
  palette: { base: '#08090C', panel: '#11141B', ink: '#F4F4F1', violet: '#A78BFA', violetDeep: '#6D28D9', lime: '#A3E635', limeDeep: '#4D7C0F', slate: '#64748B', alarm: '#F87171' },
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

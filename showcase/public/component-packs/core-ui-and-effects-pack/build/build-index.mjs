/* Builds index.json from the registry. Run from the pack root:
   node --experimental-default-type=module build/build-index.mjs
*/

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { components, groups } = await import(path.join(root, 'src/registry.js'));

const STACKS = ['htmlCssJs', 'tailwind', 'react'];
const EXPECTED = 30;
const problems = [];
const slugs = new Set();

if (components.length !== EXPECTED) problems.push('expected 30 components, found ' + components.length);
if (groups.length !== 3) problems.push('expected 3 groups, found ' + groups.length);

const entries = components.map((mod, index) => {
  const meta = mod.meta || {};
  const code = mod.code || {};
  if (!meta.slug || !meta.name || !meta.group || !meta.blurb) problems.push('incomplete meta at index ' + index);
  if (slugs.has(meta.slug)) problems.push('duplicate slug ' + meta.slug);
  slugs.add(meta.slug);
  if (typeof mod.mount !== 'function') problems.push(meta.slug + ' does not export mount()');
  STACKS.forEach((key) => {
    if (typeof code[key] !== 'string' || code[key].trim().length < 400) {
      problems.push(meta.slug + ' has an empty or thin ' + key);
    }
  });
  ['html', 'css', 'js'].forEach((key) => {
    if (typeof code[key] !== 'string' || !code[key].trim().length) {
      problems.push(meta.slug + ' is missing the ' + key + ' part');
    }
  });
  return {
    order: index + 1,
    id: meta.slug,
    slug: meta.slug,
    name: meta.name,
    group: meta.group,
    summary: meta.blurb,
    hint: meta.hint || '',
    file: 'src/components/' + meta.slug + '.js',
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

const manifest = {
  pack: 'core-ui-and-effects',
  title: 'Core UI & Effects',
  version: '1.0.0',
  built: new Date().toISOString(),
  count: entries.length,
  stacks: ['HTML + CSS + Vanilla JS', 'Tailwind', 'React / JSX'],
  dependencies: 0,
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
console.log('index.json written:', entries.length, 'components,', (bytes / 1024).toFixed(1), 'KB');

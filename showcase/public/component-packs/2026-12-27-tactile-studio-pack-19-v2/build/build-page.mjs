/* Renders index.html from build/page.template.html and the live registry:
   - family jump links
   - the static Real-World Pairing Guide (24 rows, so first paint has no shift)
   - the static module-grid skeleton that matches the rendered card heights
   - the median / total snippet size note

   Run from the pack root:
   node --experimental-default-type=module build/build-page.mjs
*/

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { components, groups } = await import(path.join(root, 'src/registry.js'));

const pad = (n) => String(n).padStart(2, '0');
const esc = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const JUMP_LABELS = {
  a: 'Studio instruments',
  b: 'Print, fabric & lab',
  c: '7-FX inspector',
  d: 'Kinetic feedback'
};

const jumps = groups
  .map((group) => {
    const count = components.filter((mod) => mod.meta.group === group.name).length;
    return `              <a href="#${group.id}"><i>${group.index}</i><span>${esc(JUMP_LABELS[group.id] || group.short)}</span><b>${count}</b></a>`;
  })
  .join('\n');

const pairing = components
  .map((mod, index) => {
    const m = mod.meta;
    return `          <button class="pair" type="button" data-slug="${m.slug}" aria-label="Open code for ${esc(m.name)} — ${esc(m.use)}">\n            <span class="pair__num">${pad(index + 1)}</span>\n            <span class="pair__name">${esc(m.name)}</span>\n            <span class="pair__arrow" aria-hidden="true">→</span>\n            <span class="pair__use">${esc(m.use)}</span>\n          </button>`;
  })
  .join('\n');

const skeleton = groups
  .map((group) => {
    const count = components.filter((mod) => mod.meta.group === group.name).length;
    const cards = Array.from({ length: count }, () => '          <article class="card"><div class="card__stage"></div><div class="card__foot"></div></article>').join('\n');
    return `      <section class="group" id="${group.id}" data-group="${group.id}" aria-hidden="true">\n        <div class="group__head"><span class="group__index">${group.index}</span><h2 class="group__name">${esc(group.name)}</h2><p class="group__note">${esc(group.note)}</p><span class="group__count">${count} modules</span></div>\n        <div class="grid">\n${cards}\n        </div>\n      </section>`;
  })
  .join('\n');

const sizes = components.map((mod) => mod.code.htmlCssJs.length).sort((a, b) => a - b);
const mid = sizes.length % 2 ? [sizes[(sizes.length - 1) / 2]] : [sizes[sizes.length / 2 - 1], sizes[sizes.length / 2]];
const median = (mid[0] + (mid[1] || 0)) / mid.length;
const total = sizes.reduce((sum, n) => sum + n, 0);
const sizeKB = (median / 1024).toFixed(1);
const totalKB = Math.round(total / 1024);

const template = fs.readFileSync(path.join(root, 'build/page.template.html'), 'utf8');
const html = template
  .replace('{{JUMPS}}', jumps)
  .replace('{{PAIRING}}', pairing)
  .replace('{{SKELETON}}', skeleton)
  .replaceAll('{{SIZE}}', sizeKB)
  .replaceAll('{{TOTAL}}', String(totalKB));

if (/\{\{[A-Z]+\}\}/.test(html)) {
  console.error('Unresolved placeholder in page template');
  process.exit(1);
}

fs.writeFileSync(path.join(root, 'index.html'), html);
console.log('index.html written:', (html.length / 1024).toFixed(1), 'KB · median', sizeKB, 'KB · total', totalKB, 'KB');

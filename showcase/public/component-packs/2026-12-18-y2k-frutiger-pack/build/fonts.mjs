/* Builds styles/fonts.css: Archivo (UI), Michroma (chrome display) and
   Silkscreen (pixel HUD) as latin-subset WOFF2 data URIs, so the pack makes
   no font request to Google or anyone else at runtime.

   Local Commit Mono (400/700) is folded in from .tmp/fonts when present.

   node build/fonts.mjs
*/

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0 Safari/537.36';
const URL_CSS = 'https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700&family=Michroma&family=Silkscreen:wght@400;700&display=swap';

const css = await (await fetch(URL_CSS, { headers: { 'User-Agent': UA } })).text();

/* Keep only the latin block of each family/weight. */
const blocks = css.split('/* ').slice(1).map((chunk) => '/* ' + chunk);
const latin = blocks.filter((chunk) => chunk.startsWith('/* latin */'));
if (!latin.length) {
  console.error(css.slice(0, 800));
  throw new Error('no latin blocks in Google CSS');
}

const faces = [];
for (const chunk of latin) {
  const family = /font-family: '([^']+)'/.exec(chunk)[1];
  const weight = /font-weight: (\d+)/.exec(chunk)[1];
  const src = /url\(([^)]+)\)/.exec(chunk)[1];
  const buffer = Buffer.from(await (await fetch(src, { headers: { 'User-Agent': UA } })).arrayBuffer());
  faces.push({ family, weight, buffer });
  console.log(family, weight, Math.round(buffer.length / 1024) + 'KB');
}

const out = ['/* Self-hosted type: Archivo, Michroma, Silkscreen and Commit Mono as latin WOFF2 data URIs. No font CDN at runtime. */'];
faces.forEach((face) => {
  out.push(
    `@font-face{font-family:'${face.family}';font-style:normal;font-weight:${face.weight};font-display:swap;` +
      `src:url(data:font/woff2;base64,${face.buffer.toString('base64')}) format('woff2');}`
  );
});

/* Commit Mono ships with the earlier packs; reuse those files when present. */
const mono = [
  ['400', '/workspace/.tmp/fonts/commit-400.woff2'],
  ['700', '/workspace/.tmp/fonts/commit-700.woff2']
];
mono.forEach(([weight, file]) => {
  if (!fs.existsSync(file)) return;
  const buffer = fs.readFileSync(file);
  out.push(
    `@font-face{font-family:'Commit Mono';font-style:normal;font-weight:${weight};font-display:swap;` +
      `src:url(data:font/woff2;base64,${buffer.toString('base64')}) format('woff2');}`
  );
  console.log('Commit Mono', weight, Math.round(buffer.length / 1024) + 'KB');
});

const text = out.join('\n') + '\n';
fs.writeFileSync(path.join(ROOT, 'styles/fonts.css'), text);
console.log('styles/fonts.css', Math.round(text.length / 1024) + 'KB');

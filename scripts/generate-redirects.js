/**
 * generate-redirects.js
 * Delegates GitHub Pages static staging and redirect stub emission to stage-provider.js
 * so GitHub Pages strictly publishes templates assigned to provider='github-pages'
 * plus all internal and cross-provider redirect stubs from deployments/redirects.json.
 *
 * Usage: node scripts/generate-redirects.js [outDir]
 */

const path = require('path');
const { execFileSync } = require('child_process');

const stageScript = path.join(__dirname, 'stage-provider.js');
const outDir = process.argv[2] || '_site';

execFileSync(process.execPath, [stageScript, 'github-pages', outDir], {
  stdio: 'inherit',
});

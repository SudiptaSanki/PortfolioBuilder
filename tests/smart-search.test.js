const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { parseCssColor, describeColorHex, extractSearchProfile } = require('../scripts/extract-search-profile');

const repoRoot = path.resolve(__dirname, '..');

function runTsSearchQueries(queries) {
  const script = `
    import fs from 'node:fs';
    import { createSearchIndex, runSmartSearch } from './showcase/src/lib/smartSearch.ts';
    const catalog = JSON.parse(fs.readFileSync('showcase/public/data/templates-catalog.json', 'utf8'));
    const idx = createSearchIndex(catalog);
    const out = {};
    for (const q of ${JSON.stringify(queries)}) {
      const r = runSmartSearch(idx, q);
      out[q] = {
        mode: r.mode,
        corrections: r.corrections,
        terms: r.terms,
        strictCount: r.strictMatches.length,
        strictTop: r.strictMatches.slice(0, 5).map(m => ({ id: m.item.id, score: m.score, reasons: m.reasons })),
        partialCount: r.partialMatches.length,
        partialTop: r.partialMatches.slice(0, 6).map(m => ({ id: m.item.id, matched: m.matchedConcepts, missing: m.missingConcepts })),
      };
    }
    console.log(JSON.stringify(out));
  `;
  const stdout = execFileSync(process.execPath, ['--experimental-strip-types', '--input-type=module', '-e', script], {
    cwd: repoRoot,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
  });
  return JSON.parse(stdout.trim());
}

describe('Deep Code-Verified Search Profile Extractor', () => {
  it('parses modern CSS hsl(), rgb(), and hex colors accurately', () => {
    assert.equal(parseCssColor('#fff'), '#ffffff');
    assert.equal(parseCssColor('hsl(328 40% 96%)'), '#f9f1f5');
    assert.equal(parseCssColor('rgb(57, 255, 20)'), '#39ff14');
    assert.ok(describeColorHex('#f9f1f5', 'bg').includes('light'));
    assert.ok(describeColorHex('#f9f1f5', 'bg').includes('pink'));
    assert.ok(describeColorHex('#07080b', 'bg').includes('dark'));
    assert.ok(describeColorHex('#39ff14', 'accent').includes('green'));
  });

  it('extracts accurate light/dark palettes and avoids false style noise on real templates', () => {
    const catalog = JSON.parse(fs.readFileSync(path.join(repoRoot, 'showcase/public/data/templates-catalog.json'), 'utf8'));
    const byId = new Map(catalog.map((t) => [t.id, t]));

    const lightEntry = byId.get('game-developer-light');
    assert.ok(lightEntry, 'game-developer-light must exist in catalog');
    const lightDir = path.join(repoRoot, lightEntry.path);
    const lightMeta = JSON.parse(fs.readFileSync(path.join(lightDir, 'template.json'), 'utf8'));
    const lightProf = extractSearchProfile(lightDir, lightMeta, '#e879f9');
    assert.equal(lightProf.searchProfile.tone, 'light');
    assert.ok(lightProf.searchProfile.colors.includes('pink'));

    const medEntry = byId.get('da-vinci-precision');
    assert.ok(medEntry, 'da-vinci-precision must exist in catalog');
    const medDir = path.join(repoRoot, medEntry.path);
    const medMeta = JSON.parse(fs.readFileSync(path.join(medDir, 'template.json'), 'utf8'));
    const medProf = extractSearchProfile(medDir, medMeta, '#f87171');
    assert.equal(medProf.searchProfile.tone, 'light');
    assert.equal(medProf.searchProfile.styles.includes('cyberpunk'), false, 'Light medical HUD must not be tagged cyberpunk');
  });
});

describe('Harsh Typo-Tolerant Semantic Search Engine (917 Real Templates)', () => {
  const results = runTsSearchQueries([
    'y2k',
    'y2k design gaming websites',
    'y2k health care',
    'helthcare',
    'cybrpunk gmaing',
    'cream minimal doctor',
    'neon green fitness',
    'pink light game developer',
    'brutlist 3d',
    'zxqwpk nonsense',
  ]);

  it('strips filler words and returns strict multi-concept matches for "y2k design gaming websites"', () => {
    const r = results['y2k design gaming websites'];
    assert.equal(r.mode, 'strict');
    assert.ok(r.strictCount >= 5 && r.strictCount <= 35, `Expected harsh focused count, got ${r.strictCount}`);
    const topIds = r.strictTop.map((x) => x.id);
    assert.ok(topIds.includes('cyber-headset') || topIds.includes('8-biome-3d-explorer'));
  });

  it('harshly rejects empty multi-term combinations ("y2k health care") instead of dumping unrelated pages', () => {
    const r = results['y2k health care'];
    assert.equal(r.mode, 'no-exact-combo');
    assert.equal(r.strictCount, 0);
    assert.ok(r.partialCount > 0, 'Should provide labeled balanced partial fallbacks');
    const matchedSets = new Set(r.partialTop.map((x) => x.matched.join('+')));
    assert.ok(matchedSets.has('y2k') && matchedSets.has('healthcare'), 'Partial fallback should balance both concepts');
  });

  it('corrects spelling typos via Damerau-Levenshtein and maps meaning accurately', () => {
    const hc = results['helthcare'];
    assert.equal(hc.mode, 'strict');
    assert.equal(hc.corrections[0]?.to, 'healthcare');
    assert.equal(hc.strictTop[0]?.id, 'doctor-clinical-clean');

    const cg = results['cybrpunk gmaing'];
    assert.equal(cg.mode, 'strict');
    assert.equal(cg.corrections.length, 2);
    assert.ok(cg.strictTop.some((x) => x.id === 'gaming-streamer-cyber-neon' || x.id === 'streamer-neon-gaming'));

    const b3d = results['brutlist 3d'];
    assert.equal(b3d.mode, 'strict');
    assert.equal(b3d.corrections[0]?.to, 'brutalist');
    assert.ok(b3d.strictCount <= 15);
  });

  it('pinpoints exact color + tone + role combinations with razor-sharp precision', () => {
    assert.equal(results['cream minimal doctor'].strictTop[0]?.id, 'doctor-clinical-clean');
    assert.equal(results['neon green fitness'].strictTop[0]?.id, 'personal-trainer-fit-transform');
    assert.equal(results['pink light game developer'].strictTop[0]?.id, 'game-developer-light');
  });

  it('returns clean empty mode for gibberish queries', () => {
    const r = results['zxqwpk nonsense'];
    assert.equal(r.mode, 'empty');
    assert.equal(r.strictCount, 0);
    assert.equal(r.partialCount, 0);
  });
});

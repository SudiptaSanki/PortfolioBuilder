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

describe('Harsh Typo-Tolerant Semantic Search Engine (957 Real Templates)', () => {
  const results = runTsSearchQueries([
    'y2k',
    'y2k design gaming websites',
    'y2k health care',
    'brutalist bakery',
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

  it('finds the real Y2K clinic template ("y2k health care") and rejects empty combos ("brutalist bakery")', () => {
    const y2kMed = results['y2k health care'];
    assert.equal(y2kMed.mode, 'strict');
    assert.ok(y2kMed.strictTop.some((x) => x.id === 'helix-y2k-clinic'));

    const r = results['brutalist bakery'];
    assert.equal(r.mode, 'no-exact-combo');
    assert.equal(r.strictCount, 0);
    assert.ok(r.partialCount > 0, 'Should provide labeled balanced partial fallbacks');
    const matchedSets = new Set(r.partialTop.map((x) => x.matched.join('+')));
    assert.ok(matchedSets.has('brutalist') && matchedSets.has('bakery'), 'Partial fallback should balance both concepts');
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

describe('Zero-Dead-End Search v2: Partial Prefixes, Broken Words & Guaranteed Fallbacks', () => {
  function runFullQueries(queries) {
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
          strictCount: r.strictMatches.length,
          partialCount: r.partialMatches.length,
          fallbackCount: r.fallbackMatches.length,
          suggestedQueries: r.suggestedQueries,
          topId: (r.strictMatches[0] || r.partialMatches[0] || r.fallbackMatches[0])?.item?.id,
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

  const v2 = runFullQueries([
    'y2',
    'y',
    '3',
    'bru',
    'brtlst',
    'archtct',
    'darkgold',
    'gld',
    'drk',
    'ai',
    '3d',
    'zxqwpk nonsense',
  ]);

  it('resolves "y2" prefix directly to "y2k" with strict Y2K template matches', () => {
    assert.equal(v2['y2'].mode, 'strict');
    assert.equal(v2['y2'].corrections[0]?.to, 'y2k');
    assert.ok(v2['y2'].strictCount >= 15);
  });

  it('resolves 1-char, 2-char, vowel-dropped skeletons, and mashed compounds without dead ends', () => {
    for (const q of ['y', '3', 'bru', 'brtlst', 'archtct', 'darkgold', 'gld', 'drk', 'ai', '3d']) {
      assert.equal(v2[q].mode, 'strict', `Expected strict resolution for "${q}"`);
      assert.ok(v2[q].strictCount > 0, `Expected non-empty matches for "${q}"`);
    }
  });

  it('guarantees non-empty fallbackMatches and suggestedQueries even on random gibberish', () => {
    assert.equal(v2['zxqwpk nonsense'].mode, 'empty');
    assert.ok(v2['zxqwpk nonsense'].fallbackCount >= 12);
    assert.ok(v2['zxqwpk nonsense'].suggestedQueries.length >= 4);
  });

  it('matches 3D, cyberpunk, fantasy, multiverse, bento, and misspelled filler queries cleanly', () => {
    const custom = runTsSearchQueries([
      '3d websit',
      'cyber portfolio designer',
      'cybrpunk desiner',
      'fantsy dragon',
      'multivers portal',
      'bnto ai',
      '3d globe',
      'day night developer',
    ]);
    assert.equal(custom['3d websit'].mode, 'strict');
    assert.ok(custom['3d websit'].strictCount >= 50);
    assert.equal(custom['cyber portfolio designer'].mode, 'strict');
    assert.ok(custom['cyber portfolio designer'].strictTop.some((x) => x.id === 'multiverse-portfolio' || x.id === 'cyberpunk-portfolio'));
    assert.equal(custom['cybrpunk desiner'].mode, 'strict');
    assert.equal(custom['cybrpunk desiner'].strictTop[0]?.id, 'multiverse-portfolio');
    assert.equal(custom['fantsy dragon'].strictTop[0]?.id, 'fantasy-portfolio');
    assert.equal(custom['multivers portal'].strictTop[0]?.id, 'multiverse-portfolio');
    assert.equal(custom['bnto ai'].strictTop[0]?.id, 'ai-bento-dashboard');
    assert.ok(custom['3d globe'].strictCount <= 15);
    assert.ok(custom['3d globe'].strictTop.some((x) => x.id === 'cyberpunk-portfolio'));
    assert.equal(custom['day night developer'].strictTop[0]?.id, 'modern-react-profile');
    assert.ok(custom['day night developer'].strictCount <= 10);
  });

  it('resolves exact hyphenated template slug queries directly as strict match #1', () => {
    const slugRes = runTsSearchQueries(['maru-press-velocity-svelte']);
    assert.equal(slugRes['maru-press-velocity-svelte'].mode, 'strict');
    assert.equal(slugRes['maru-press-velocity-svelte'].strictTop[0]?.id, 'maru-press-velocity-svelte');
  });
});

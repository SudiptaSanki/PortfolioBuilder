/**
 * scripts/similarity/deterministic.js
 * Layer 1 Deterministic Duplicate & Structural Similarity Engine.
 *
 * Detects:
 *  - Exact code bundle duplication (SHA-256 over code files)
 *  - Identical or near-identical HTML DOM skeletons (text stripped)
 *  - Identical or near-identical CSS layout architectures (palette colors, fonts,
 *    and :root token values stripped to catch color/font reskins deterministically)
 *  - Behavioral & dependency signatures (Three.js, GSAP, Canvas, WebAudio, etc.)
 *  - Metadata similarity (category, role, stack, tags, description tokens)
 *
 * Uses incremental fingerprint caching in registry/cache/fingerprints.json so unchanged
 * templates and component packs are never re-parsed on subsequent runs.
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const CODE_EXTS = new Set(['.html', '.css', '.js', '.mjs', '.jsx', '.ts', '.tsx', '.vue', '.svelte']);
const IGNORED_DIRS = new Set(['node_modules', '.git', 'dist', 'out', 'vendor']);
const IGNORED_FILES = new Set(['template.json', 'pack.json', 'tool.json', 'run.bat', 'sandbox.config.json', 'README.md']);

function sha256(str) {
  return crypto.createHash('sha256').update(str).digest('hex');
}

function walkCodeFiles(rootDir) {
  const files = [];
  if (!rootDir || !fs.existsSync(rootDir)) return files;

  function walk(curr) {
    const entries = fs.readdirSync(curr, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));
    for (const entry of entries) {
      const full = path.join(curr, entry.name);
      if (entry.isDirectory()) {
        if (IGNORED_DIRS.has(entry.name)) continue;
        walk(full);
      } else if (entry.isFile()) {
        if (IGNORED_FILES.has(entry.name)) continue;
        const ext = path.extname(entry.name).toLowerCase();
        if (CODE_EXTS.has(ext) && !/\.min\.js$/i.test(entry.name)) {
          files.push(full);
        }
      }
    }
  }
  walk(rootDir);
  return files;
}

function extractDomStructure(html) {
  if (!html) return { hash: '', tokens: [], outline: '' };
  const cleaned = html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script\b[\s\S]*?<\/script>/gi, '<script/>')
    .replace(/<style\b[\s\S]*?<\/style>/gi, '<style/>')
    .replace(/<svg\b[\s\S]*?<\/svg>/gi, '<svg/>');

  const tagSeq = [];
  const tagRe = /<\/?([a-z][a-z0-9-]*)([^>]*)>/gi;
  let m;
  while ((m = tagRe.exec(cleaned)) !== null) {
    const isClose = m[0].startsWith('</');
    const tag = m[1].toLowerCase();
    if (['meta', 'link', 'title', 'br', 'hr', 'source'].includes(tag)) continue;
    let roleHint = '';
    if (!isClose) {
      const cls = m[2].match(/\bclass=["']([^"']+)["']/i);
      if (cls) {
        const classes = cls[1]
          .split(/\s+/)
          .filter((c) => c && !/^(is-|has-|active|open|show|sr-only|text-|bg-)/.test(c))
          .slice(0, 2)
          .sort()
          .join('.');
        if (classes) roleHint = `.${classes}`;
      }
    }
    tagSeq.push(isClose ? `/${tag}` : `${tag}${roleHint}`);
  }

  // Create 3-gram structural shingles for Jaccard similarity
  const shingles = new Set();
  for (let i = 0; i + 2 < tagSeq.length; i++) {
    shingles.add(`${tagSeq[i]}>${tagSeq[i + 1]}>${tagSeq[i + 2]}`);
  }
  const outline = tagSeq.slice(0, 60).join(' ');
  return {
    hash: sha256(tagSeq.join('|')).slice(0, 16),
    tokens: Array.from(shingles).slice(0, 180),
    outline,
  };
}

function extractCssArchitecture(css) {
  if (!css) return { hash: '', selectors: [], layoutSummary: '' };
  // Strip comments, :root color/font token definitions, color values, and font names
  const stripped = css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/:root\s*\{[\s\S]*?\}/g, '')
    .replace(/#[0-9a-fA-F]{3,8}\b/g, '#C')
    .replace(/rgba?\([^)]+\)/gi, 'rgb(C)')
    .replace(/hsla?\([^)]+\)/gi, 'hsl(C)')
    .replace(/font-family\s*:[^;{}]+;/gi, 'font-family:F;')
    .replace(/\s+/g, ' ')
    .trim();

  const selectors = new Set();
  const selRe = /([^{}@]+)\{/g;
  let m;
  while ((m = selRe.exec(stripped)) !== null) {
    const s = m[1].trim().slice(0, 64);
    if (s && !s.startsWith('from') && !s.startsWith('to') && !/^\d+%/.test(s)) {
      selectors.add(s);
    }
  }

  const layoutFeatures = [];
  if (/display\s*:\s*grid/i.test(stripped)) layoutFeatures.push('css-grid');
  if (/display\s*:\s*flex/i.test(stripped)) layoutFeatures.push('flexbox');
  if (/position\s*:\s*sticky/i.test(stripped)) layoutFeatures.push('sticky');
  if (/clip-path\s*:/i.test(stripped)) layoutFeatures.push('clip-path');
  if (/perspective\s*:/i.test(stripped)) layoutFeatures.push('3d-perspective');
  if (/@keyframes/i.test(stripped)) layoutFeatures.push('keyframes');
  if (/scroll-snap/i.test(stripped)) layoutFeatures.push('scroll-snap');
  if (/backdrop-filter/i.test(stripped)) layoutFeatures.push('glassmorphism');

  return {
    hash: sha256(stripped).slice(0, 16),
    selectors: Array.from(selectors).slice(0, 160),
    layoutSummary: layoutFeatures.join(', '),
  };
}

function extractBehaviorFeatures(allJs, allHtml, itemMeta) {
  const combined = `${allHtml}\n${allJs}`.toLowerCase();
  const feats = new Set();
  if (/three(?:\.module|\.min)?\.js|three\.scene|webglrenderer/.test(combined)) feats.add('threejs');
  if (/getcontext\(['"]webgl/.test(combined)) feats.add('webgl');
  if (/getcontext\(['"]2d/.test(combined)) feats.add('canvas2d');
  if (/gsap|scrolltrigger/.test(combined)) feats.add('gsap');
  if (/lenis/.test(combined)) feats.add('lenis');
  if (/audiocontext|webkitsaudiocontext/.test(combined)) feats.add('webaudio');
  if (/intersectionobserver/.test(combined)) feats.add('intersection-observer');
  if (/requestanimationframe/.test(combined)) feats.add('raf-loop');
  if (/<svg\b/.test(combined)) feats.add('inline-svg');
  if (/pointermove|mousemove/.test(combined)) feats.add('pointer-tracking');
  if (/localstorage/.test(combined)) feats.add('local-storage');
  for (const lib of itemMeta.libraries || []) feats.add(String(lib).toLowerCase());
  return Array.from(feats).sort();
}

function tokenizeMeta(meta) {
  const raw = [
    meta.name || '',
    meta.role || '',
    meta.category || '',
    meta.theme || '',
    meta.description || '',
    ...(meta.tags || []),
  ]
    .join(' ')
    .toLowerCase();
  const stop = new Set(['the', 'and', 'for', 'with', 'that', 'this', 'from', 'into', 'html', 'css', 'js', 'core', 'static', 'portfolio', 'template', 'site', 'page']);
  return Array.from(
    new Set(
      raw
        .replace(/[^a-z0-9-]+/g, ' ')
        .split(/\s+/)
        .filter((w) => w.length >= 3 && !stop.has(w))
    )
  ).slice(0, 60);
}

function computeDirectoryHash(codeFiles, rootDir) {
  const parts = codeFiles.map((f) => {
    const rel = path.relative(rootDir, f).replace(/\\/g, '/');
    const st = fs.statSync(f);
    return `${rel}:${st.size}:${Math.floor(st.mtimeMs)}`;
  });
  return sha256(parts.join('\n')).slice(0, 16);
}

function fingerprintDirectory(item, repoRoot, existingCache = {}) {
  const absDir = item.absDir || (item.path ? path.join(repoRoot, item.path) : null);
  if (!absDir || !fs.existsSync(absDir)) {
    return {
      id: item.id,
      kind: item.kind || 'template',
      name: item.name || item.id,
      category: item.category || '',
      role: item.role || '',
      stack: item.stack || '',
      dirStamp: 'manifest-only',
      codeHash: '',
      domHash: '',
      cssHash: '',
      pageCount: 0,
      domTokens: [],
      cssSelectors: [],
      behaviors: item.libraries || [],
      metaTokens: tokenizeMeta(item),
      digest: {
        outline: '',
        layoutSummary: '',
        description: item.description || '',
      },
    };
  }

  const codeFiles = walkCodeFiles(absDir);
  const dirStamp = codeFiles.length > 0 ? computeDirectoryHash(codeFiles, absDir) : 'no-code-files';
  const cached = existingCache[item.id];
  if (cached && cached.dirStamp === dirStamp) {
    return cached;
  }

  let htmlConcat = '';
  let cssConcat = '';
  let jsConcat = '';
  let pageCount = 0;
  const codeHashParts = [];

  for (const f of codeFiles) {
    const ext = path.extname(f).toLowerCase();
    const content = fs.readFileSync(f, 'utf8');
    const norm = content.replace(/\r\n/g, '\n').trim();
    codeHashParts.push(`${path.relative(absDir, f).replace(/\\/g, '/')}=${sha256(norm).slice(0, 12)}`);
    if (ext === '.html') {
      pageCount++;
      if (htmlConcat.length < 180000) htmlConcat += '\n' + content.slice(0, 60000);
      // Extract inline <style> blocks so single-file HTML templates get CSS layout fingerprinting
      const styleMatches = content.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi);
      for (const sm of styleMatches) {
        if (cssConcat.length < 180000) cssConcat += '\n' + sm[1].slice(0, 40000);
      }
    } else if (ext === '.css') {
      if (cssConcat.length < 180000) cssConcat += '\n' + content.slice(0, 60000);
    } else {
      if (jsConcat.length < 180000) jsConcat += '\n' + content.slice(0, 40000);
    }
  }

  const dom = extractDomStructure(htmlConcat);
  const css = extractCssArchitecture(cssConcat);
  const behaviors = extractBehaviorFeatures(jsConcat, htmlConcat, item);

  return {
    id: item.id,
    kind: item.kind || 'template',
    name: item.name || item.id,
    category: item.category || '',
    role: item.role || '',
    stack: item.stack || '',
    dirStamp: codeFiles.length > 0 ? dirStamp : 'no-code-files',
    codeHash: codeHashParts.length > 0 ? sha256(codeHashParts.join('|')).slice(0, 16) : '',
    domHash: dom.hash,
    cssHash: css.hash,
    pageCount,
    domTokens: dom.tokens,
    cssSelectors: css.selectors,
    behaviors,
    metaTokens: tokenizeMeta(item),
    digest: {
      outline: dom.outline.slice(0, 420),
      layoutSummary: css.layoutSummary,
      description: (item.description || '').slice(0, 220),
    },
  };
}

function jaccard(arrA, arrB, setA = null, setB = null) {
  const sA = setA || new Set(arrA);
  const sB = setB || new Set(arrB);
  if (sA.size === 0 && sB.size === 0) return 0;
  const [small, large] = sA.size <= sB.size ? [sA, sB] : [sB, sA];
  let inter = 0;
  for (const x of small) {
    if (large.has(x)) inter++;
  }
  const union = sA.size + sB.size - inter;
  return union === 0 ? 0 : inter / union;
}

function attachInMemorySets(fp) {
  if (!fp._sets) {
    Object.defineProperty(fp, '_sets', {
      enumerable: false,
      configurable: true,
      value: {
        dom: new Set(fp.domTokens || []),
        css: new Set(fp.cssSelectors || []),
        beh: new Set(fp.behaviors || []),
        meta: new Set(fp.metaTokens || []),
      },
    });
  }
  return fp._sets;
}

function compareFingerprints(a, b) {
  const exactCode = Boolean(a.codeHash && b.codeHash && a.codeHash === b.codeHash);
  const exactDom = Boolean(a.domHash && b.domHash && a.domHash === b.domHash);
  const exactCss = Boolean(a.cssHash && b.cssHash && a.cssHash === b.cssHash);

  const setsA = attachInMemorySets(a);
  const setsB = attachInMemorySets(b);

  const domSim = exactDom ? 1 : jaccard(a.domTokens || [], b.domTokens || [], setsA.dom, setsB.dom);
  const cssSim = exactCss ? 1 : jaccard(a.cssSelectors || [], b.cssSelectors || [], setsA.css, setsB.css);
  const behSim = jaccard(a.behaviors || [], b.behaviors || [], setsA.beh, setsB.beh);
  const metaSim = jaccard(a.metaTokens || [], b.metaTokens || [], setsA.meta, setsB.meta);

  // Weighted structural + functional score (palette-independent!)
  let score;
  if (exactCode) {
    score = 1.0;
  } else {
    score = 0.42 * domSim + 0.34 * cssSim + 0.14 * behSim + 0.10 * metaSim;
    if (exactDom && exactCss) score = Math.max(score, 0.96);
    else if (exactCss && domSim >= 0.7) score = Math.max(score, 0.88);
  }

  const reasons = [];
  if (exactCode) reasons.push('Exact code bundle SHA-256 match');
  if (exactDom) reasons.push('Identical HTML DOM skeleton');
  else if (domSim >= 0.55) reasons.push(`High DOM structure overlap (${Math.round(domSim * 100)}%)`);
  if (exactCss) reasons.push('Identical token-stripped CSS layout architecture');
  else if (cssSim >= 0.55) reasons.push(`High CSS layout selector overlap (${Math.round(cssSim * 100)}%)`);
  if (behSim >= 0.7 && (a.behaviors || []).length >= 2) {
    reasons.push(`Shared technical stack & APIs (${(a.behaviors || []).filter((x) => (b.behaviors || []).includes(x)).join(', ')})`);
  }
  if (metaSim >= 0.5) reasons.push(`Overlapping role/topic metadata (${Math.round(metaSim * 100)}%)`);

  return {
    score: Number(score.toFixed(4)),
    exactCode,
    exactDom,
    exactCss,
    breakdown: {
      dom: Number(domSim.toFixed(3)),
      css: Number(cssSim.toFixed(3)),
      behavior: Number(behSim.toFixed(3)),
      metadata: Number(metaSim.toFixed(3)),
    },
    reasons,
  };
}

function findTopMatches(targetFp, corpusFps, topK = 3) {
  const scored = [];
  for (const cand of corpusFps) {
    if (cand.id === targetFp.id) continue;
    if (cand.kind !== targetFp.kind) continue;
    const cmp = compareFingerprints(targetFp, cand);
    if (cmp.score >= 0.25) {
      scored.push({
        matchId: cand.id,
        matchName: cand.name,
        matchCategory: cand.category,
        matchRole: cand.role,
        ...cmp,
      });
    }
  }
  scored.sort((x, y) => y.score - x.score || x.matchId.localeCompare(y.matchId));
  return scored.slice(0, topK);
}

module.exports = {
  fingerprintDirectory,
  compareFingerprints,
  findTopMatches,
  extractDomStructure,
  extractCssArchitecture,
  jaccard,
};

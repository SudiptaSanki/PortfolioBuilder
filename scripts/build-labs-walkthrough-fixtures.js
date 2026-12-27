#!/usr/bin/env node
/**
 * scripts/build-labs-walkthrough-fixtures.js
 * Pre-extracts compact real fixtures from holt-industrial-spatial-studio,
 * kora-analog-darkroom-studio, and 2 real Effects Shelf components so the
 * homepage LabsWalkthrough runs instantaneously with zero cross-origin fetches.
 */

const fs = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '..');
const outPath = path.join(repoRoot, 'showcase', 'src', 'data', 'labs-walkthrough-fixtures.json');

const GH_BASE = 'https://sudiptasanki.github.io/PortfolioBuilder/';

function rewriteCssUrls(css, sheetUrl) {
  return String(css || '').replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/gi, (m, q, raw) => {
    const t = raw.trim();
    if (!t || /^(https?:|data:|blob:|#)/i.test(t)) return m;
    try {
      const abs = new URL(t, sheetUrl).href;
      return `url("${abs}")`;
    } catch {
      return m;
    }
  });
}

function rewriteHtmlUrls(html, docBaseUrl) {
  return String(html || '').replace(/\b(src|href)=(["'])([^"']+)\2/gi, (m, attr, q, raw) => {
    const t = raw.trim();
    if (!t || /^(https?:|data:|blob:|mailto:|tel:|#|javascript:)/i.test(t)) return m;
    if (attr.toLowerCase() === 'href' && /\.html?(#.*)?$/i.test(t)) return `href="#"`;
    try {
      const abs = new URL(t, docBaseUrl).href;
      return `${attr}="${abs}"`;
    } catch {
      return m;
    }
  });
}

function extractLocalTemplateFixture(relPath, id, name, palette) {
  const dir = path.join(repoRoot, relPath);
  const shardPath = relPath.replace(/^templates\/static\/html\//, '');
  const baseUrl = `${GH_BASE}${shardPath}/`;
  const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');

  const bodyMatch = html.match(/<body\b([^>]*)>([\s\S]*?)<\/body>/i);
  const bodyAttrs = bodyMatch ? bodyMatch[1] : '';
  const bodyClassMatch = bodyAttrs.match(/\bclass=["']([^"']+)["']/i);
  const bodyClass = bodyClassMatch ? bodyClassMatch[1] : '';
  const rawBody = bodyMatch ? bodyMatch[2] : html;

  // Strip scripts from preview fixture for crisp deterministic instant rendering
  const cleanBody = rawBody.replace(/<script\b[\s\S]*?<\/script>/gi, '');

  // Grab non-font stylesheets (and link fonts.css externally instead of bloating fixture JSON with 338 KB base64 WOFF2)
  const externalStylesheets = [];
  const cssChunks = [];
  const linkRe = /<link\b[^>]*rel=["']stylesheet["'][^>]*>/gi;
  let lm;
  while ((lm = linkRe.exec(html)) !== null) {
    const hm = lm[0].match(/\bhref=["']([^"']+)["']/i);
    if (!hm) continue;
    const href = hm[1];
    if (/^https?:/i.test(href)) {
      externalStylesheets.push(href);
      continue;
    }
    const sheetAbsUrl = new URL(href, baseUrl).href;
    if (/fonts\.css$/i.test(href)) {
      externalStylesheets.push(sheetAbsUrl);
      continue;
    }
    const localSheet = path.join(dir, href);
    if (fs.existsSync(localSheet)) {
      const sheetCss = fs.readFileSync(localSheet, 'utf8');
      cssChunks.push(rewriteCssUrls(sheetCss, sheetAbsUrl));
    }
  }

  // Extract inline <style>
  const stRe = /<style\b[^>]*>([\s\S]*?)<\/style>/gi;
  let sm;
  while ((sm = stRe.exec(html)) !== null) {
    cssChunks.push(rewriteCssUrls(sm[1], baseUrl));
  }

  // Grab hero + header markup (compact first ~2 top-level semantic blocks) for crisp walkthrough stage
  const resolvedBody = rewriteHtmlUrls(cleanBody, baseUrl);
  const headerMatch = resolvedBody.match(/<header\b[\s\S]*?<\/header>/i);
  const navMatch = resolvedBody.match(/<nav\b[\s\S]*?<\/nav>/i);
  const mainMatch = resolvedBody.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  const mainInner = mainMatch ? mainMatch[1] : resolvedBody;
  const firstSectionMatch = mainInner.match(/<section\b[\s\S]*?<\/section>/i);

  const heroHtmlParts = [];
  if (headerMatch && (!mainMatch || !mainInner.includes(headerMatch[0]))) heroHtmlParts.push(headerMatch[0]);
  else if (navMatch && (!mainMatch || !mainInner.includes(navMatch[0]))) heroHtmlParts.push(navMatch[0]);
  if (firstSectionMatch) heroHtmlParts.push(firstSectionMatch[0]);
  const snippetHtml = heroHtmlParts.length > 0 ? heroHtmlParts.join('\n') : resolvedBody.slice(0, 12000);

  return {
    id,
    name,
    palette,
    baseUrl,
    bodyClass,
    externalStylesheets,
    baseCss: cssChunks.join('\n\n'),
    html: snippetHtml,
  };
}

function buildFixtures() {
  const holt = extractLocalTemplateFixture(
    'templates/static/html/creative/industrial-designer/holt-industrial-spatial-studio',
    'holt-industrial-spatial-studio',
    'Holt Industrial Spatial Studio',
    { id: 'holt-light', name: 'Holt Warm Stone', bg: '#f8f7f3', surface: '#efede6', text: '#161614', muted: '#5c5b55', accent: '#1d4ed8' }
  );

  const kora = extractLocalTemplateFixture(
    'templates/static/html/creative/photographer/kora-analog-darkroom-studio',
    'kora-analog-darkroom-studio',
    'Kora Analog Darkroom Studio',
    { id: 'kora-paper', name: 'Kora Paper', bg: '#f5eedc', surface: '#ebe1c8', text: '#1c1814', muted: '#5e5347', accent: '#b45309' }
  );

  // Two real component blocks pulled from our Effects Shelf / component pack ecosystem
  const shelfComponents = [
    {
      id: 'pb-reel-contact-strip',
      name: 'Studio Metric & Reel Strip',
      category: 'Sections',
      html: `<section class="pb-wk-strip" aria-label="Studio archive index"><div class="pb-wk-strip-inner"><div class="pb-wk-cell"><span class="pb-wk-k">Archive</span><strong>Plate Series 01-12</strong></div><div class="pb-wk-cell"><span class="pb-wk-k">Process</span><strong>Medium format &amp; spatial CAD</strong></div><div class="pb-wk-cell"><span class="pb-wk-k">Availability</span><strong>Booking Q1 2027</strong></div></div></section>`,
      css: `.pb-wk-strip{padding:28px 32px;border-top:1px solid rgba(128,128,128,.24);border-bottom:1px solid rgba(128,128,128,.24);background:var(--pb-surface,#121217);color:var(--pb-text,#f4f4f5);font-family:ui-monospace,SFMono-Regular,Menlo,monospace}.pb-wk-strip-inner{max-width:1160px;margin:0 auto;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}.pb-wk-cell{display:flex;flex-direction:column;gap:4px}.pb-wk-k{font-size:11px;opacity:.65;letter-spacing:.04em;text-transform:uppercase}.pb-wk-cell strong{font-size:14px;font-weight:600;color:var(--pb-accent,#e7b86b)}@media(max-width:640px){.pb-wk-strip-inner{grid-template-columns:1fr}}`,
      js: '',
    },
    {
      id: 'pb-inquiry-band',
      name: 'Direct Commission Inquiry',
      category: 'Calls to Action',
      html: `<section class="pb-wk-cta"><div class="pb-wk-cta-inner"><div><h2>Commission a new project</h2><p>Share scope, timeline, and reference material for a direct studio response.</p></div><a class="pb-wk-btn" href="#contact">Send Project Brief</a></div></section>`,
      css: `.pb-wk-cta{padding:36px 32px;background:var(--pb-bg,#09090b);color:var(--pb-text,#f4f4f5)}.pb-wk-cta-inner{max-width:1160px;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:18px}.pb-wk-cta h2{margin:0;font-size:24px;letter-spacing:-.02em}.pb-wk-cta p{margin:6px 0 0;opacity:.76;font-size:14px}.pb-wk-btn{display:inline-flex;align-items:center;padding:11px 18px;border-radius:8px;background:var(--pb-accent,#e7b86b);color:#09090b;font-weight:600;font-size:13px;text-decoration:none}`,
      js: '',
    },
  ];

  const payload = {
    generatedFor: 'homepage-labs-walkthrough',
    templates: { holt, kora },
    components: shelfComponents,
  };

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(payload) + '\n', 'utf8');
  const kb = (Buffer.byteLength(JSON.stringify(payload), 'utf8') / 1024).toFixed(1);
  console.log(`Built labs-walkthrough-fixtures.json (${kb} KB): holt, kora, ${shelfComponents.length} components.`);
}

buildFixtures();

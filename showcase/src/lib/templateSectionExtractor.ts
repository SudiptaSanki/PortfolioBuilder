/**
 * showcase/src/lib/templateSectionExtractor.ts
 * Parses any of the 917 Portfolio Builder templates into modular, isolated,
 * drag-and-drop StudioSectionBlocks with scoped CSS and resolved asset URLs.
 *
 * Works identically in browser and Node.js test environments.
 */

export type SectionKind =
  | 'navbar'
  | 'hero'
  | 'features'
  | 'work'
  | 'about'
  | 'testimonials'
  | 'pricing'
  | 'contact'
  | 'footer'
  | 'component'
  | 'section';

export interface StudioSectionStyleOverrides {
  bgColor?: string;
  textColor?: string;
  accentColor?: string;
  paddingY?: number;
  borderRadius?: number;
  fontScale?: number;
}

export interface StudioSectionBlock {
  uid: string;
  sourceTemplateId?: string;
  sourceTemplateName?: string;
  kind: SectionKind;
  label: string;
  html: string;
  css: string;
  js: string;
  externalStylesheets?: string[];
  overrides?: StudioSectionStyleOverrides;
}

export interface ExtractableTemplateMeta {
  id: string;
  name: string;
  path: string;
  role?: string;
  category?: string;
  headline?: string;
  description?: string;
  palette?: { bg: string; fg: string; accent: string };
  deployment?: {
    liveUrl?: string;
    baseUrl?: string;
    path?: string;
  };
}

export interface ExtractedTemplateBundle {
  templateId: string;
  templateName: string;
  externalStylesheets: string[];
  sections: StudioSectionBlock[];
}

const RAW_GITHUB_BASE = 'https://raw.githubusercontent.com/SudiptaSanki/PortfolioBuilder/main/';
const GH_PAGES_BASE = 'https://sudiptasanki.github.io/PortfolioBuilder/';

let uidSeq = 1;
export function nextStudioSectionUid(prefix = 'sec'): string {
  uidSeq += 1;
  return `${prefix}-${Date.now().toString(36)}-${uidSeq}`;
}

function isAbsoluteOrSpecialUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return true;
  return /^(https?:\/\/|\/\/|data:|blob:|mailto:|tel:|javascript:|#)/i.test(trimmed);
}

export function resolveRelativeUrl(rel: string, baseDirUrl: string): string {
  const trimmed = rel.trim();
  if (isAbsoluteOrSpecialUrl(trimmed)) return trimmed;
  try {
    const normalizedBase = baseDirUrl.endsWith('/') ? baseDirUrl : `${baseDirUrl}/`;
    return new URL(trimmed, normalizedBase).toString();
  } catch {
    return trimmed;
  }
}

/**
 * Rewrites relative src="", href="", poster="", and inline CSS url(...) references
 * so extracted sections render images and icons reliably inside Visual Studio and blob: tabs.
 */
export function rewriteRelativeAssetUrls(input: string, baseDirUrl: string): string {
  if (!input || !baseDirUrl) return input;

  let out = input.replace(
    /\b(src|href|poster)=(["'])([^"']+)\2/gi,
    (full, attr, quote, val) => {
      if (isAbsoluteOrSpecialUrl(val)) return full;
      return `${attr}=${quote}${resolveRelativeUrl(val, baseDirUrl)}${quote}`;
    }
  );

  out = out.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/gi, (full, quote, val) => {
    if (isAbsoluteOrSpecialUrl(val)) return full;
    const q = quote || '"';
    return `url(${q}${resolveRelativeUrl(val, baseDirUrl)}${q})`;
  });

  return out;
}

function splitTopLevelCssBlocks(css: string): string[] {
  const blocks: string[] = [];
  let depth = 0;
  let start = 0;
  let inSingle = false;
  let inDouble = false;
  let inComment = false;

  for (let i = 0; i < css.length; i++) {
    const ch = css[i];
    const next = css[i + 1];

    if (inComment) {
      if (ch === '*' && next === '/') {
        inComment = false;
        i++;
      }
      continue;
    }
    if (!inSingle && !inDouble && ch === '/' && next === '*') {
      inComment = true;
      i++;
      continue;
    }
    if (!inDouble && ch === "'" && css[i - 1] !== '\\') {
      inSingle = !inSingle;
      continue;
    }
    if (!inSingle && ch === '"' && css[i - 1] !== '\\') {
      inDouble = !inDouble;
      continue;
    }
    if (inSingle || inDouble) continue;

    if (ch === '{') {
      depth++;
    } else if (ch === '}') {
      depth = Math.max(0, depth - 1);
      if (depth === 0) {
        blocks.push(css.slice(start, i + 1));
        start = i + 1;
      }
    } else if (ch === ';' && depth === 0) {
      blocks.push(css.slice(start, i + 1));
      start = i + 1;
    }
  }
  const tail = css.slice(start).trim();
  if (tail) blocks.push(tail);
  return blocks;
}

function scopeSingleSelector(sel: string, scopeAttr: string): string {
  const s = sel.trim();
  if (!s) return '';
  if (s === ':root' || s === 'html' || s === 'body' || s === 'html, body') {
    return scopeAttr;
  }
  if (/^(from|to|\d+(\.\d+)?%)$/i.test(s)) {
    return s;
  }
  const replacedRoot = s.replace(/\b(html|body|:root)\b/gi, scopeAttr);
  if (replacedRoot.includes(scopeAttr)) {
    return replacedRoot;
  }
  return `${scopeAttr} ${s}`;
}

/**
 * Scopes a template's stylesheet under [data-pb-uid="<uid>"] so combining a Hero from
 * Template A with a Gallery from Template B never causes global CSS collisions.
 */
export function scopeCssToSection(rawCss: string, scopeSelector: string): string {
  if (!rawCss || !rawCss.trim()) return '';
  const blocks = splitTopLevelCssBlocks(rawCss);
  const out: string[] = [];

  for (const rawBlock of blocks) {
    const block = rawBlock.trim();
    if (!block) continue;

    // Keep @import, @charset, @font-face, and @keyframes global
    if (/^@(import|charset|font-face|property|-webkit-keyframes|keyframes)\b/i.test(block)) {
      out.push(block);
      continue;
    }

    const braceIdx = block.indexOf('{');
    if (braceIdx === -1) {
      out.push(block);
      continue;
    }

    const prelude = block.slice(0, braceIdx).trim();
    const inner = block.slice(braceIdx + 1, block.lastIndexOf('}'));

    // Recurse inside conditional group at-rules (@media, @supports, @container, @layer)
    if (/^@(media|supports|container|layer)\b/i.test(prelude)) {
      out.push(`${prelude} {\n${scopeCssToSection(inner, scopeSelector)}\n}`);
      continue;
    }

    if (prelude.startsWith('@')) {
      out.push(block);
      continue;
    }

    const scopedSelectors = prelude
      .split(',')
      .map((s) => scopeSingleSelector(s, scopeSelector))
      .filter(Boolean)
      .join(', ');

    if (scopedSelectors) {
      out.push(`${scopedSelectors} {${inner}}`);
    }
  }

  return out.join('\n');
}

function stripTagsToPlainText(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

function inferSectionKindAndLabel(tagName: string, attrs: string, markup: string, index: number): {
  kind: SectionKind;
  label: string;
} {
  const lowerTag = tagName.toLowerCase();
  const attrBlob = `${lowerTag} ${attrs}`.toLowerCase();

  let kind: SectionKind = 'section';
  if (lowerTag === 'nav' || /\b(nav|navbar|topbar|menubar)\b/.test(attrBlob)) {
    kind = 'navbar';
  } else if (lowerTag === 'footer' || /\b(footer|colophon)\b/.test(attrBlob)) {
    kind = 'footer';
  } else if (
    (lowerTag === 'header' && index <= 1) ||
    /\b(hero|banner|masthead|intro|splash)\b/.test(attrBlob)
  ) {
    kind = 'hero';
  } else if (/\b(work|project|portfolio|case-stud|gallery|showcase)\b/.test(attrBlob)) {
    kind = 'work';
  } else if (/\b(pricing|plan|tier|rate)\b/.test(attrBlob)) {
    kind = 'pricing';
  } else if (/\b(testimonial|review|client|quote|praise)\b/.test(attrBlob)) {
    kind = 'testimonials';
  } else if (/\b(contact|hire|inquir|book|connect|cta)\b/.test(attrBlob)) {
    kind = 'contact';
  } else if (/\b(about|bio|story|experience|timeline|resume)\b/.test(attrBlob)) {
    kind = 'about';
  } else if (/\b(feature|service|skill|capabilit|stack|offer)\b/.test(attrBlob)) {
    kind = 'features';
  } else if (index === 0 && lowerTag === 'header') {
    kind = 'navbar';
  } else if (index <= 1 && /<h1\b/i.test(markup)) {
    kind = 'hero';
  }

  const headingMatch = markup.match(/<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/i);
  const headingText = headingMatch ? stripTagsToPlainText(headingMatch[1]).slice(0, 44) : '';

  const kindPrefix: Record<SectionKind, string> = {
    navbar: 'Navigation',
    hero: 'Hero',
    features: 'Features',
    work: 'Projects',
    about: 'About',
    testimonials: 'Testimonials',
    pricing: 'Pricing',
    contact: 'Contact',
    footer: 'Footer',
    component: 'Component',
    section: `Section ${index + 1}`,
  };

  const prefix = kindPrefix[kind];
  const label =
    headingText && kind !== 'navbar' && kind !== 'footer'
      ? `${prefix}: ${headingText}`
      : prefix;

  return { kind, label };
}

const VOID_TAGS = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input',
  'link', 'meta', 'param', 'source', 'track', 'wbr',
]);

interface TopElementChunk {
  tagName: string;
  attrs: string;
  outerHtml: string;
  innerHtml: string;
}

/**
 * Pure balanced top-level HTML element splitter so extraction runs deterministically
 * in both Browser and Node.js without external DOM dependencies.
 */
function parseTopLevelElements(htmlFragment: string): TopElementChunk[] {
  const chunks: TopElementChunk[] = [];
  const clean = htmlFragment
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '');

  const tagRegex = /<\/?([a-zA-Z][a-zA-Z0-9-]*)(\s[^>]*)?>/g;
  let depth = 0;
  let openTag = '';
  let openAttrs = '';
  let openStart = 0;
  let innerStart = 0;

  let match: RegExpExecArray | null;
  while ((match = tagRegex.exec(clean)) !== null) {
    const fullTag = match[0];
    const tagName = match[1].toLowerCase();
    const attrs = match[2] || '';
    const isClosing = fullTag.startsWith('</');
    const isSelfClosing = fullTag.endsWith('/>') || VOID_TAGS.has(tagName);

    if (!isClosing) {
      if (depth === 0) {
        if (isSelfClosing) {
          continue;
        }
        openTag = tagName;
        openAttrs = attrs;
        openStart = match.index;
        innerStart = match.index + fullTag.length;
        depth = 1;
      } else if (!isSelfClosing) {
        depth++;
      }
    } else if (depth > 0) {
      depth--;
      if (depth === 0) {
        const endIdx = match.index + fullTag.length;
        chunks.push({
          tagName: openTag,
          attrs: openAttrs,
          outerHtml: clean.slice(openStart, endIdx).trim(),
          innerHtml: clean.slice(innerStart, match.index).trim(),
        });
      }
    }
  }

  return chunks;
}

/**
 * Parses a full HTML document (plus external CSS/JS text) into clean, individually
 * draggable StudioSectionBlocks.
 */
export function extractSectionsFromHtmlDocument(
  rawHtml: string,
  options: {
    templateId?: string;
    templateName?: string;
    extraCss?: string;
    extraJs?: string;
    baseDirUrl?: string;
  } = {}
): ExtractedTemplateBundle {
  const baseDirUrl = options.baseDirUrl || '';
  const templateId = options.templateId || 'custom-template';
  const templateName = options.templateName || 'Imported Template';

  // 1. Collect external Google Fonts / CDN stylesheets and inline <style> blocks
  const externalStylesheets: string[] = [];
  const linkRegex = /<link\b[^>]*rel=["']stylesheet["'][^>]*>/gi;
  let lm: RegExpExecArray | null;
  while ((lm = linkRegex.exec(rawHtml)) !== null) {
    const hrefMatch = lm[0].match(/\bhref=(["'])([^"']+)\1/i);
    if (hrefMatch) {
      const href = hrefMatch[2].trim();
      if (/^https?:\/\//i.test(href) || href.startsWith('//')) {
        const abs = href.startsWith('//') ? `https:${href}` : href;
        if (!externalStylesheets.includes(abs)) externalStylesheets.push(abs);
      }
    }
  }

  const inlineStyles: string[] = [];
  const styleRegex = /<style\b[^>]*>([\s\S]*?)<\/style>/gi;
  let sm: RegExpExecArray | null;
  while ((sm = styleRegex.exec(rawHtml)) !== null) {
    inlineStyles.push(sm[1]);
  }

  const inlineScripts: string[] = [];
  const scriptRegex = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  let scm: RegExpExecArray | null;
  while ((scm = scriptRegex.exec(rawHtml)) !== null) {
    const attrs = scm[1] || '';
    if (!/\bsrc=/i.test(attrs) && (!/\btype=/i.test(attrs) || /javascript|module/i.test(attrs))) {
      const code = scm[2].trim();
      if (code) inlineScripts.push(code);
    }
  }

  const combinedRawCss = rewriteRelativeAssetUrls(
    [options.extraCss || '', ...inlineStyles].filter(Boolean).join('\n\n'),
    baseDirUrl
  );
  const combinedRawJs = [options.extraJs || '', ...inlineScripts].filter(Boolean).join('\n\n');

  // 2. Extract <body> content (or full fragment if no <body> tag)
  const bodyMatch = rawHtml.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
  const bodyHtml = bodyMatch ? bodyMatch[1] : rawHtml;

  // 3. Unwrap single outer wrapper divs or <main> containers so real landmarks surface
  let topChunks = parseTopLevelElements(bodyHtml);
  const flattened: TopElementChunk[] = [];
  for (const chunk of topChunks) {
    if (chunk.tagName === 'main' || (topChunks.length === 1 && chunk.tagName === 'div')) {
      const innerChunks = parseTopLevelElements(chunk.innerHtml);
      if (innerChunks.length >= 2) {
        flattened.push(...innerChunks);
        continue;
      }
    }
    flattened.push(chunk);
  }
  if (flattened.length > 0) {
    topChunks = flattened;
  }

  // Filter out empty decorative overlay divs (< 24 chars of text and no media/svg/canvas)
  const meaningful = topChunks.filter((c) => {
    const txt = stripTagsToPlainText(c.outerHtml);
    const hasMedia = /<(img|svg|canvas|video|form|nav|ul)\b/i.test(c.outerHtml);
    return txt.length >= 16 || hasMedia;
  });

  const finalChunks =
    meaningful.length > 0
      ? meaningful
      : [
          {
            tagName: 'section',
            attrs: '',
            outerHtml: `<section class="imported-template-body">${bodyHtml}</section>`,
            innerHtml: bodyHtml,
          },
        ];

  const sections: StudioSectionBlock[] = finalChunks.map((chunk, idx) => {
    const uid = nextStudioSectionUid('tpl');
    const resolvedHtml = rewriteRelativeAssetUrls(chunk.outerHtml, baseDirUrl);
    const { kind, label } = inferSectionKindAndLabel(chunk.tagName, chunk.attrs, resolvedHtml, idx);

    return {
      uid,
      sourceTemplateId: templateId,
      sourceTemplateName: templateName,
      kind,
      label,
      html: resolvedHtml,
      css: combinedRawCss,
      js: idx === 0 ? combinedRawJs : '',
      externalStylesheets,
    };
  });

  return {
    templateId,
    templateName,
    externalStylesheets,
    sections,
  };
}

/**
 * Fallback synthesized section set for SSR/framework templates if raw index.html is unavailable.
 */
export function buildFallbackSectionsFromMetadata(meta: ExtractableTemplateMeta): ExtractedTemplateBundle {
  const pal = meta.palette || { bg: '#0b0b0f', fg: '#f4f4f5', accent: '#e7b86b' };
  const title = meta.headline || meta.name;
  const desc =
    meta.description ||
    `Portfolio layout crafted for ${meta.role || meta.category || 'modern creators'}.`;
  const baseCss = `
    :root { --bg: ${pal.bg}; --fg: ${pal.fg}; --accent: ${pal.accent}; }
    body { background: var(--bg); color: var(--fg); font-family: system-ui, -apple-system, sans-serif; }
    .pb-fb-wrap { max-width: 1120px; margin: 0 auto; padding: 56px 28px; }
    .pb-fb-nav { display: flex; justify-content: space-between; align-items: center; padding: 20px 28px; max-width: 1120px; margin: 0 auto; border-bottom: 1px solid rgba(255,255,255,0.1); }
    .pb-fb-btn { display: inline-block; padding: 11px 20px; border-radius: 8px; background: var(--accent); color: #09090b; font-weight: 600; text-decoration: none; }
    .pb-fb-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 18px; margin-top: 24px; }
    .pb-fb-card { padding: 22px; border-radius: 12px; border: 1px solid rgba(128,128,128,0.22); background: rgba(128,128,128,0.06); }
  `;

  return {
    templateId: meta.id,
    templateName: meta.name,
    externalStylesheets: [],
    sections: [
      {
        uid: nextStudioSectionUid('tpl'),
        sourceTemplateId: meta.id,
        sourceTemplateName: meta.name,
        kind: 'navbar',
        label: 'Navigation',
        html: `<nav class="pb-fb-nav"><strong>${meta.name}</strong><div style="display:flex;gap:20px;font-size:14px"><a href="#work" style="color:inherit;text-decoration:none">Work</a><a href="#contact" style="color:inherit;text-decoration:none">Contact</a></div></nav>`,
        css: baseCss,
        js: '',
      },
      {
        uid: nextStudioSectionUid('tpl'),
        sourceTemplateId: meta.id,
        sourceTemplateName: meta.name,
        kind: 'hero',
        label: `Hero: ${title.slice(0, 36)}`,
        html: `<header class="pb-fb-wrap"><p style="color:${pal.accent};font-size:13px;font-weight:600;margin:0 0 12px">${meta.role || meta.category || 'Portfolio'}</p><h1 style="font-size:clamp(32px,5vw,56px);line-height:1.06;margin:0 0 18px">${title}</h1><p style="max-width:58ch;opacity:0.8;line-height:1.6;margin:0 0 26px">${desc}</p><a href="#work" class="pb-fb-btn">Explore Selected Work</a></header>`,
        css: baseCss,
        js: '',
      },
      {
        uid: nextStudioSectionUid('tpl'),
        sourceTemplateId: meta.id,
        sourceTemplateName: meta.name,
        kind: 'work',
        label: 'Projects: Featured Case Studies',
        html: `<section id="work" class="pb-fb-wrap"><h2 style="font-size:26px;margin:0">Selected Projects</h2><div class="pb-fb-grid"><article class="pb-fb-card"><h3 style="margin:0 0 8px">Flagship Release</h3><p style="margin:0;opacity:0.78;font-size:14px;line-height:1.5">End-to-end architecture, visual systems, and measurable delivery metrics.</p></article><article class="pb-fb-card"><h3 style="margin:0 0 8px">Interactive System</h3><p style="margin:0;opacity:0.78;font-size:14px;line-height:1.5">Responsive interface built with accessible keyboard and motion craft.</p></article><article class="pb-fb-card"><h3 style="margin:0 0 8px">Field Research</h3><p style="margin:0;opacity:0.78;font-size:14px;line-height:1.5">Production case study documenting constraints, benchmarks, and outcomes.</p></article></div></section>`,
        css: baseCss,
        js: '',
      },
    ],
  };
}

/**
 * Fetches a live template over CORS from GitHub Raw / GitHub Pages shards, pulls linked
 * relative stylesheets/scripts, and extracts all semantic sections ready for Visual Studio.
 */
export async function fetchAndExtractTemplateSections(
  meta: ExtractableTemplateMeta
): Promise<ExtractedTemplateBundle> {
  const cleanPath = (meta.path || '').replace(/^\/+|\/+$/g, '');
  const candidateHtmlUrls: Array<{ htmlUrl: string; baseDir: string }> = [];

  if (cleanPath) {
    const rawDir = `${RAW_GITHUB_BASE}${cleanPath}/`;
    candidateHtmlUrls.push({ htmlUrl: `${rawDir}index.html`, baseDir: rawDir });
  }

  if (meta.deployment?.liveUrl) {
    const live = meta.deployment.liveUrl;
    const htmlUrl = live.endsWith('.html')
      ? live
      : live.endsWith('/')
        ? `${live}index.html`
        : `${live}/index.html`;
    const baseDir = htmlUrl.slice(0, htmlUrl.lastIndexOf('/') + 1);
    candidateHtmlUrls.push({ htmlUrl, baseDir });
  } else if (cleanPath.startsWith('templates/static/html/')) {
    const rel = cleanPath.replace(/^templates\/static\/html\//, '');
    const ghDir = `${GH_PAGES_BASE}${rel}/`;
    candidateHtmlUrls.push({ htmlUrl: `${ghDir}index.html`, baseDir: ghDir });
  }

  for (const cand of candidateHtmlUrls) {
    try {
      const resp = await fetch(cand.htmlUrl);
      if (!resp.ok) continue;
      const htmlText = await resp.text();
      if (!htmlText || htmlText.trim().length < 40) continue;

      // Fetch relative CSS stylesheets referenced in <head>
      const relCssUrls: string[] = [];
      const linkRe = /<link\b[^>]*rel=["']stylesheet["'][^>]*>/gi;
      let m: RegExpExecArray | null;
      while ((m = linkRe.exec(htmlText)) !== null) {
        const hm = m[0].match(/\bhref=(["'])([^"']+)\1/i);
        if (hm && !isAbsoluteOrSpecialUrl(hm[2])) {
          relCssUrls.push(resolveRelativeUrl(hm[2], cand.baseDir));
        }
      }

      const cssParts = await Promise.all(
        relCssUrls.slice(0, 6).map(async (u) => {
          try {
            const r = await fetch(u);
            return r.ok ? await r.text() : '';
          } catch {
            return '';
          }
        })
      );

      // Fetch relative local JS files if small and self-contained
      const relJsUrls: string[] = [];
      const scriptRe = /<script\b[^>]*src=(["'])([^"']+)\1[^>]*><\/script>/gi;
      let sm: RegExpExecArray | null;
      while ((sm = scriptRe.exec(htmlText)) !== null) {
        if (!isAbsoluteOrSpecialUrl(sm[2])) {
          relJsUrls.push(resolveRelativeUrl(sm[2], cand.baseDir));
        }
      }

      const jsParts = await Promise.all(
        relJsUrls.slice(0, 3).map(async (u) => {
          try {
            const r = await fetch(u);
            return r.ok ? await r.text() : '';
          } catch {
            return '';
          }
        })
      );

      return extractSectionsFromHtmlDocument(htmlText, {
        templateId: meta.id,
        templateName: meta.name,
        extraCss: cssParts.filter(Boolean).join('\n\n'),
        extraJs: jsParts.filter(Boolean).join('\n\n'),
        baseDirUrl: cand.baseDir,
      });
    } catch {
      // Try next candidate shard
    }
  }

  return buildFallbackSectionsFromMetadata(meta);
}

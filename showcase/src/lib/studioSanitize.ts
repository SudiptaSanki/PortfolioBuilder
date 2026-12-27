/**
 * showcase/src/lib/studioSanitize.ts
 * Strict URL, CSS, HTML, rawtext, and identifier sanitizers for Visual Page Studio,
 * preview frames, URL parameters, and exported templates.
 */

const SAFE_ID_RE = /^[a-z0-9][a-z0-9-]{0,120}$/i;
const RASTER_DATA_URL_RE = /^data:image\/(png|jpeg|webp|gif|avif);base64,[A-Za-z0-9+/=]+$/i;
const MAX_RASTER_BYTES = 2 * 1024 * 1024;

export function isValidTemplateId(raw: unknown): raw is string {
  return typeof raw === 'string' && SAFE_ID_RE.test(raw.trim());
}

export function sanitizeFavoriteIds(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of raw) {
    if (typeof item !== 'string') continue;
    const trimmed = item.trim();
    if (!SAFE_ID_RE.test(trimmed) || seen.has(trimmed)) continue;
    seen.add(trimmed);
    out.push(trimmed);
  }
  return out;
}

export function sanitizeFavoriteKey(raw: unknown, maxLen = 120): string {
  if (typeof raw !== 'string') return '';
  const cleaned = raw
    .replace(/[\u0000-\u001f\u007f/\\<>'"`]/g, '')
    .replace(/\.\.+/g, '.')
    .trim()
    .slice(0, maxLen);
  if (!cleaned || cleaned === '.' || cleaned === '..') return '';
  return cleaned;
}

export function sanitizeFavoriteNames(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of raw) {
    const clean = sanitizeFavoriteKey(item);
    if (!clean || seen.has(clean)) continue;
    seen.add(clean);
    out.push(clean);
  }
  return out;
}

export function sanitizeQueryParam(raw: string | null | undefined, maxLen = 120): string {
  if (!raw || typeof raw !== 'string') return '';
  return raw
    .replace(/[\u0000-\u001f\u007f<>'"`\\]/g, '')
    .trim()
    .slice(0, maxLen);
}

export function escapeHtml(raw: string): string {
  return String(raw || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function escapeRawtextClose(raw: string): string {
  return String(raw || '')
    .replace(/<\/(script|style)/gi, '<\\/$1')
    .replace(/<!--/g, '<\\!--');
}

function stripControlChars(raw: string): string {
  return raw.replace(/[\u0000-\u0020\u007f]/g, '');
}

export function estimateDataUrlBytes(dataUrl: string): number {
  const comma = dataUrl.indexOf(',');
  if (comma === -1) return 0;
  const b64 = dataUrl.slice(comma + 1);
  const padding = b64.endsWith('==') ? 2 : b64.endsWith('=') ? 1 : 0;
  return Math.max(0, Math.floor((b64.length * 3) / 4) - padding);
}

export function sanitizeUrl(raw: unknown, kind: 'href' | 'src' | 'stylesheet'): string {
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';

  const compact = stripControlChars(trimmed).toLowerCase();
  if (
    compact.startsWith('javascript:') ||
    compact.startsWith('vbscript:') ||
    compact.startsWith('data:text/html') ||
    compact.startsWith('data:image/svg')
  ) {
    return '';
  }

  if (kind === 'href') {
    if (trimmed.startsWith('#')) return trimmed;
    if (compact.startsWith('mailto:') || compact.startsWith('tel:')) return trimmed;
    try {
      const u = new URL(trimmed);
      if (u.protocol === 'https:' || u.protocol === 'http:') return u.toString();
    } catch {
      return '';
    }
    return '';
  }

  if (kind === 'stylesheet') {
    try {
      const u = new URL(trimmed);
      if (u.protocol === 'https:' || u.protocol === 'http:') return u.toString();
    } catch {
      return '';
    }
    return '';
  }

  // kind === 'src' (images)
  if (RASTER_DATA_URL_RE.test(trimmed)) {
    if (estimateDataUrlBytes(trimmed) > MAX_RASTER_BYTES) return '';
    return trimmed;
  }
  try {
    const u = new URL(trimmed);
    if (u.protocol === 'https:' || u.protocol === 'http:') return u.toString();
  } catch {
    return '';
  }
  return '';
}

export function sanitizeCssValue(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  const val = raw.trim();
  if (!val || val.length > 320) return '';
  if (/[;{}\\]|\/\*|\*\/|@import|expression\s*\(|javascript:|vbscript:|data\s*:\s*text\/html|data\s*:\s*image\/svg/i.test(val)) {
    return '';
  }
  // If url(...) appears, enforce matching quotes and safe http/https or raster base64
  const urlMatches = val.matchAll(/url\(\s*([^)]*)\s*\)/gi);
  for (const m of urlMatches) {
    const rawArg = (m[1] || '').trim();
    const quoted = rawArg.match(/^(["'])(.*)\1$/);
    if ((rawArg.startsWith('"') || rawArg.startsWith("'")) && !quoted) return '';
    const inner = quoted ? quoted[2].trim() : rawArg;
    if (!sanitizeUrl(inner, 'src')) return '';
  }
  return val;
}

export function sanitizeColorOrGradient(raw: unknown): string {
  const clean = sanitizeCssValue(raw);
  if (!clean) return '';
  if (/^#[0-9a-f]{3,8}$/i.test(clean)) return clean;
  if (/^(rgba?|hsla?|oklch|oklab|color-mix|var)\([^;{}]+\)$/i.test(clean)) return clean;
  if (/^(linear|radial|conic)-gradient\([^;{}]+\)$/i.test(clean)) return clean;
  if (/^[a-z]{3,24}$/i.test(clean)) return clean;
  return '';
}

export function sanitizeToken(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  return raw.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 80);
}

export function generateSessionToken(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID().replace(/-/g, '');
  }
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 12)}`;
}

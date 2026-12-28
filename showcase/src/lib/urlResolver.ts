/* eslint-disable @typescript-eslint/no-explicit-any */
import previewThumbIds from '@/data/preview-thumbs.json';

const PREVIEW_THUMB_SET = new Set<string>(Array.isArray(previewThumbIds) ? previewThumbIds : []);

export interface ResolvedThumb {
  src: string;
  fallbackSrc: string;
  isEdgeThumb: boolean;
}

/**
 * Resolves the fastest globally edge-cached preview thumbnail URL for a template:
 *  1. Same-origin Cloudflare Pages WebP preview (/previews/<id>.webp, 330+ PoPs incl. Tokyo & Singapore)
 *  2. jsDelivr multi-CDN mirror for Alex-DevDrift/Assets images (with automatic raw.githubusercontent fallback)
 *  3. Direct HTTPS preview URL when present
 */
export function resolvePreviewThumbUrl(template: any): ResolvedThumb | null {
  const id = String(template?.id || '').trim();
  if (id && PREVIEW_THUMB_SET.has(id)) {
    return {
      src: `/previews/${encodeURIComponent(id)}.webp`,
      fallbackSrc: '',
      isEdgeThumb: true,
    };
  }

  const raw = typeof template?.preview === 'string' ? template.preview.trim() : '';
  if (!raw || !raw.startsWith('https://')) return null;

  const ghRawMatch = raw.match(
    /^https:\/\/raw\.githubusercontent\.com\/([^/]+)\/([^/]+)\/(?:refs\/heads\/)?([^/]+)\/(.+)$/i
  );
  if (ghRawMatch) {
    const [, owner, repo, branch, filePath] = ghRawMatch;
    return {
      src: `https://cdn.jsdelivr.net/gh/${owner}/${repo}@${branch}/${filePath}`,
      fallbackSrc: raw,
      isEdgeThumb: true,
    };
  }

  return { src: raw, fallbackSrc: '', isEdgeThumb: false };
}

export type DeploymentStatus = 'active' | 'pending' | 'broken' | 'deprecated' | 'migrated';

export interface ResolvedTemplateUrls {
  provider: string;
  type: string;
  shard: string;
  status: DeploymentStatus;
  isAvailable: boolean;
  isCommunity: boolean;
  embeddable: boolean;
  isSameOriginFallback: boolean;
  statusMessage?: string;
  baseUrl: string;
  previewUrl: string;
  displayUrlPath: string;
  githubUrl: string;
  contributorName: string;
  contributorGithub: string;
  contributorUrl: string;
}

const DEFAULT_SHARD_BASES: Record<string, string> = {
  'github-pages-01': 'https://sudiptasanki.github.io/PortfolioBuilder',
  'cloudflare-static-01': 'https://templates-01.portfoliobuilders.pages.dev',
  'netlify-static-01': 'https://portfolio4builders.netlify.app',
  'vercel-runtime-01': 'https://portfolio4builders.vercel.app',
  'firebase-static-01': 'https://portfolio4builders.web.app',
  'cloudflare-edge-01': 'https://portfoliobuilders.workers.dev'
};

/**
 * resolveTemplateUrl
 * Centralized, provider-independent URL resolver for Portfolio Builder.
 * Encapsulates core sharding, contributor-hosted external deployments,
 * iframe embeddability safety, and live status handling.
 */
export function resolveTemplateUrl(template: any): ResolvedTemplateUrls {
  const deployment = template.deployment || {};
  const contributor = template.contributor || {};
  const rawPath = (template.path || deployment.path || '').replace(/\\/g, '/');
  const cleanPath = rawPath.replace(/^\/+/, '').replace(/\/index\.html$/, '');

  // 1. Shard, Provider & Ownership resolution
  let provider = deployment.provider || template.platform || 'github-pages';
  const type = deployment.type || 'shared-static';
  const shard = deployment.shard || (provider === 'github-pages' ? 'github-pages-01' : 'default');
  const status: DeploymentStatus = deployment.status || 'active';
  const isAvailable = status === 'active';
  const isCommunity =
    deployment.managedBy === 'core'
      ? false
      : type === 'contributor-hosted' ||
        type === 'external' ||
        deployment.managedBy === 'contributor' ||
        shard === 'contributor-external';
  const embeddable = isAvailable && deployment.embeddable !== false;

  let statusMessage: string | undefined;
  if (status === 'broken') {
    statusMessage = 'Preview node currently offline. Source code is verified and accessible on GitHub.';
  } else if (status === 'pending') {
    statusMessage = 'Deployment is pending verification.';
  } else if (status === 'deprecated') {
    statusMessage = 'This template version is deprecated.';
  } else if (status === 'migrated') {
    statusMessage = 'Template is migrating to a new hosting shard.';
  } else if (!embeddable && isAvailable) {
    statusMessage = 'Hosted on an external preview host (opens in a new tab).';
  }

  // 2. Base URL resolution
  let baseUrl = deployment.baseUrl || DEFAULT_SHARD_BASES[shard] || '';

  // 3. Live Preview URL resolution
  let previewUrl = deployment.liveUrl || '';
  let isSameOriginFallback = false;

  if (!previewUrl) {
    if (cleanPath.includes('/static/html/')) {
      const relPath = cleanPath.split('/static/html/')[1];
      baseUrl = baseUrl || 'https://sudiptasanki.github.io/PortfolioBuilder';
      previewUrl = `${baseUrl}/${relPath}/index.html`;
      provider = 'github-pages';
    } else if (
      cleanPath.includes('/static/react/') ||
      cleanPath.includes('/static/vue/') ||
      cleanPath.includes('/static/svelte/')
    ) {
      const marker = cleanPath.includes('/static/react/')
        ? '/static/react/'
        : cleanPath.includes('/static/vue/')
          ? '/static/vue/'
          : '/static/svelte/';
      const rawRelPath = cleanPath.split(marker)[1];
      // Reconcile Netlify react-neon hosted path (technology/ vs repo technical/)
      const relPath = rawRelPath.replace(/^technical\/frontend-developer\/react-neon$/, 'technology/frontend-developer/react-neon');
      baseUrl = baseUrl || 'https://portfolio4builders.netlify.app';
      previewUrl = `${baseUrl}/${relPath}/index.html`;
      provider = 'netlify';
    } else if (cleanPath.includes('/static/nextjs/')) {
      const relPath = cleanPath.split('/static/nextjs/')[1];
      baseUrl = baseUrl || 'https://portfolio4builders.vercel.app';
      previewUrl = `${baseUrl}/${relPath}`;
      provider = 'vercel';
    } else {
      previewUrl = '/' + cleanPath + (cleanPath.endsWith('.html') ? '' : '/index.html');
      provider = 'cloudflare-pages';
      isSameOriginFallback = true;
    }
  } else if (previewUrl.startsWith('/') && !previewUrl.startsWith('//')) {
    isSameOriginFallback = true;
  }

  // 4. Clean display URL label for browser chrome
  const displayUrlPath = previewUrl
    .replace(/^https?:\/\//i, '')
    .replace(/\/index\.html$/i, '')
    .replace(/\/$/, '');

  // 5. Canonical GitHub source link (Track 2 points to contributor repo; Track 1 / Core points to our repo)
  const codePath = cleanPath.replace(/\/(dist|out)$/, '');
  const externalRepo = template.source?.repository;
  const githubUrl = externalRepo
    ? externalRepo
    : `https://github.com/SudiptaSanki/PortfolioBuilder/tree/main/${codePath}`;

  const contributorName = contributor.name || 'PortfolioBuilder Core';
  const contributorGithub = contributor.github || '';
  const contributorUrl =
    contributor.url ||
    (contributorGithub ? `https://github.com/${contributorGithub}` : 'https://github.com/SudiptaSanki/PortfolioBuilder');

  return {
    provider,
    type,
    shard,
    status,
    isAvailable,
    isCommunity,
    embeddable,
    isSameOriginFallback,
    statusMessage,
    baseUrl,
    previewUrl,
    displayUrlPath,
    githubUrl,
    contributorName,
    contributorGithub,
    contributorUrl,
  };
}

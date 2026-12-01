/* eslint-disable @typescript-eslint/no-explicit-any */

export type DeploymentStatus = 'active' | 'pending' | 'broken' | 'deprecated' | 'migrated';

export interface ResolvedTemplateUrls {
  provider: string;
  type: string;
  shard: string;
  status: DeploymentStatus;
  isAvailable: boolean;
  statusMessage?: string;
  baseUrl: string;
  previewUrl: string;
  displayUrlPath: string;
  githubUrl: string;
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
 * Encapsulates all deployment metadata, sharding, and live status handling.
 */
export function resolveTemplateUrl(template: any): ResolvedTemplateUrls {
  const deployment = template.deployment || {};
  const rawPath = (template.path || deployment.path || '').replace(/\\/g, '/');
  const cleanPath = rawPath.replace(/^\/+/, '').replace(/\/index\.html$/, '');

  // 1. Shard & Provider resolution
  let provider = deployment.provider || template.platform || 'github-pages';
  const type = deployment.type || 'shared-static';
  const shard = deployment.shard || (provider === 'github-pages' ? 'github-pages-01' : 'default');
  const status: DeploymentStatus = deployment.status || 'active';
  const isAvailable = status === 'active';

  let statusMessage: string | undefined;
  if (status === 'broken') {
    statusMessage = 'Preview node currently offline. Source code is verified and accessible on GitHub.';
  } else if (status === 'pending') {
    statusMessage = 'Deployment is pending verification.';
  } else if (status === 'deprecated') {
    statusMessage = 'This template version is deprecated.';
  } else if (status === 'migrated') {
    statusMessage = 'Template is migrating to a new hosting shard.';
  }

  // 2. Base URL resolution
  let baseUrl = deployment.baseUrl || DEFAULT_SHARD_BASES[shard] || '';

  // 3. Live Preview URL resolution
  let previewUrl = deployment.liveUrl || '';

  if (!previewUrl) {
    if (cleanPath.includes('/static/html/')) {
      const relPath = cleanPath.split('/static/html/')[1];
      baseUrl = baseUrl || 'https://sudiptasanki.github.io/PortfolioBuilder';
      previewUrl = `${baseUrl}/${relPath}/index.html`;
      provider = 'github-pages';
    } else if (cleanPath.includes('/static/react/') || cleanPath.includes('/static/vue/')) {
      const marker = cleanPath.includes('/static/react/') ? '/static/react/' : '/static/vue/';
      const relPath = cleanPath.split(marker)[1];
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
    }
  }

  // 4. Clean display URL label for generated face cards
  const displayUrlPath = previewUrl
    .replace(/^https?:\/\//i, '')
    .replace(/\/index\.html$/i, '');

  // 5. GitHub canonical source repository link (points straight to exact project subfolder)
  const codePath = cleanPath.replace(/\/(dist|out)$/, '');
  const externalRepo = template.source?.repository;
  const githubUrl = externalRepo
    ? externalRepo
    : `https://github.com/SudiptaSanki/PortfolioBuilder/tree/main/${codePath}`;

  return {
    provider,
    type,
    shard,
    status,
    isAvailable,
    statusMessage,
    baseUrl,
    previewUrl,
    displayUrlPath,
    githubUrl
  };
}

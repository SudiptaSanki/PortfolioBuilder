/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Code2, Hammer, Monitor, Smartphone, Tablet, X } from 'lucide-react';
import { resolvePreviewThumbUrl, resolveTemplateUrl } from '@/lib/urlResolver';

type ViewportSize = 'desktop' | 'tablet' | 'mobile';

interface TemplatePreviewModalProps {
  template: any | null;
  onClose: () => void;
}

export default function TemplatePreviewModal({ template, onClose }: TemplatePreviewModalProps) {
  useEffect(() => {
    if (!template) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [template, onClose]);

  if (!template) return null;
  const templateKey = String(template.id || template.path || template.name);

  return (
    <TemplatePreviewModalBody
      key={templateKey}
      template={template}
      templateKey={templateKey}
      onClose={onClose}
    />
  );
}

function TemplatePreviewModalBody({
  template,
  templateKey,
  onClose,
}: {
  template: any;
  templateKey: string;
  onClose: () => void;
}) {
  const [viewport, setViewport] = useState<ViewportSize>('desktop');
  const [isLoaded, setIsLoaded] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const [useFallbackThumb, setUseFallbackThumb] = useState(false);

  const resolved = resolveTemplateUrl(template);
  const targetLink = resolved.isAvailable ? resolved.previewUrl : resolved.githubUrl;
  const canEmbed = resolved.isAvailable && resolved.embeddable;
  const sandboxAttr = resolved.isSameOriginFallback
    ? 'allow-scripts'
    : 'allow-scripts allow-same-origin';
  const resolvedThumb = resolvePreviewThumbUrl(template);
  const previewThumbUrl = resolvedThumb
    ? useFallbackThumb && resolvedThumb.fallbackSrc
      ? resolvedThumb.fallbackSrc
      : resolvedThumb.src
    : null;
  const showScreenshotFallback = !imgFailed && Boolean(previewThumbUrl);
  const handleThumbError = () => {
    if (!useFallbackThumb && resolvedThumb?.fallbackSrc) {
      setUseFallbackThumb(true);
    } else {
      setImgFailed(true);
    }
  };

  useEffect(() => {
    if (!canEmbed || isLoaded) return;
    const timer = setTimeout(() => {
      setTimedOut(true);
    }, 4500);
    return () => clearTimeout(timer);
  }, [canEmbed, isLoaded, templateKey]);

  const frameWidth =
    viewport === 'mobile' ? '390px' : viewport === 'tablet' ? '768px' : '100%';

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label={`Live preview: ${template.name}`}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-[90vh] w-full max-w-[1360px] flex-col overflow-hidden rounded-2xl border border-[#2a2a35] bg-[#0b0b0f] shadow-2xl">
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1f1f26] bg-[#111116] px-4 py-3 sm:px-5">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2.5">
              <h2 className="truncate text-base font-semibold text-[#f4f4f5]">{template.name}</h2>
              <span className="shrink-0 rounded border border-[#2a2a34] bg-[#16161d] px-2 py-0.5 font-mono text-xs text-[#d4d4d8]">
                {template.stack || 'HTML'}
              </span>
            </div>
            <p className="mt-0.5 truncate text-xs text-[#a1a1aa]">
              {template.role || template.category} · {resolved.displayUrlPath}
            </p>
          </div>

          {/* Viewport Switcher */}
          <div
            className="hidden items-center gap-1 rounded-lg border border-[#25252f] bg-[#0d0d12] p-1 md:flex"
            role="group"
            aria-label="Preview viewport width"
          >
            <button
              type="button"
              onClick={() => setViewport('desktop')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                viewport === 'desktop'
                  ? 'bg-[#f4f4f5] text-[#09090b]'
                  : 'text-[#a1a1aa] hover:text-[#f4f4f5]'
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => setViewport('tablet')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                viewport === 'tablet'
                  ? 'bg-[#f4f4f5] text-[#09090b]'
                  : 'text-[#a1a1aa] hover:text-[#f4f4f5]'
              }`}
            >
              <Tablet className="h-3.5 w-3.5" />
              <span>Tablet</span>
            </button>
            <button
              type="button"
              onClick={() => setViewport('mobile')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                viewport === 'mobile'
                  ? 'bg-[#f4f4f5] text-[#09090b]'
                  : 'text-[#a1a1aa] hover:text-[#f4f4f5]'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              <span>Mobile</span>
            </button>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {template.id && (
              <Link
                href={`/labs/?mode=studio&import=${encodeURIComponent(template.id)}`}
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#e7b86b]/45 bg-[#191610] px-3 py-1.5 text-xs font-semibold text-[#f3cb84] transition-colors hover:border-[#e7b86b]/80 hover:text-white"
              >
                <Hammer className="h-3.5 w-3.5" />
                <span>Edit in Visual Studio</span>
              </Link>
            )}
            <a
              href={resolved.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#272731] bg-[#16161c] px-3 py-1.5 text-xs font-medium text-[#e4e4e7] transition-colors hover:border-[#3f3f4a]"
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>View code</span>
            </a>
            <a
              href={targetLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#f4f4f5] px-3 py-1.5 text-xs font-medium text-[#09090b] transition-colors hover:bg-white"
            >
              <span>{resolved.isAvailable ? 'Open live site' : 'Open repository'}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close live preview"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#272731] bg-[#16161c] text-[#d4d4d8] transition-colors hover:border-[#4b4b5a] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Viewport Container (Single mounted iframe, zero reload when switching widths) */}
        <div className="relative flex flex-1 items-stretch justify-center overflow-hidden bg-[#060608] p-2 sm:p-4">
          {canEmbed ? (
            <div
              className="relative h-full overflow-hidden rounded-xl border border-[#24242f] bg-[#09090b] transition-[width] duration-200"
              style={{ width: frameWidth, maxWidth: '100%' }}
            >
              {!isLoaded && (
                <div
                  className={`absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#0b0b0f] p-6 text-center ${
                    timedOut ? '' : 'pb-shimmer'
                  }`}
                >
                  {showScreenshotFallback && previewThumbUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={previewThumbUrl}
                      alt=""
                      onError={handleThumbError}
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top opacity-25"
                    />
                  )}
                  <div className="relative z-10 flex flex-col items-center gap-2">
                    <span className="text-sm font-medium text-[#e4e4e7]">
                      {timedOut
                        ? 'This template is taking longer than expected to load.'
                        : 'Loading live template...'}
                    </span>
                    <span className="font-mono text-xs text-[#71717a]">{resolved.displayUrlPath}</span>
                    {timedOut && (
                      <a
                        href={targetLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-[#f4f4f5] px-4 py-2 text-xs font-semibold text-[#09090b] transition-colors hover:bg-white"
                      >
                        <span>Open live in new tab</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              )}
              <iframe
                key={templateKey}
                src={resolved.previewUrl}
                title={`Live preview of ${template.name}`}
                onLoad={() => {
                  setIsLoaded(true);
                  setTimedOut(false);
                }}
                sandbox={sandboxAttr}
                className={`h-full w-full border-0 transition-opacity duration-300 ${
                  isLoaded ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </div>
          ) : (
            <div className="flex w-full max-w-3xl flex-col items-center justify-center px-4 text-center">
              {showScreenshotFallback && previewThumbUrl && (
                <div className="mb-5 w-full overflow-hidden rounded-xl border border-[#24242c] bg-[#111114] shadow-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={previewThumbUrl}
                    alt={`Preview of ${template.name}`}
                    onError={handleThumbError}
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                </div>
              )}
              <p className="text-base font-semibold text-[#f4f4f5]">
                {resolved.isAvailable ? 'Opens live in a new tab' : 'Source code preview'}
              </p>
              <p className="mt-1.5 max-w-md text-sm text-[#a1a1aa]">
                {resolved.statusMessage ||
                  'This external host prevents inline preview framing. Open the live site directly or browse the source code.'}
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={targetLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#f4f4f5] px-4 py-2 text-sm font-medium text-[#09090b] hover:bg-white"
                >
                  <span>{resolved.isAvailable ? 'Open live site' : 'Open source'}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                {resolved.isAvailable && (
                  <a
                    href={resolved.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#2c2c35] bg-[#141418] px-4 py-2 text-sm font-medium text-[#e4e4e7] hover:border-[#3f3f4a] hover:text-white"
                  >
                    <span>View source</span>
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

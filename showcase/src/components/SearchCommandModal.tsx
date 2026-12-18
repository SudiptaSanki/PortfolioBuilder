'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, ArrowUpRight, Search, X } from 'lucide-react';
import catalogStats from '@/data/catalog-stats.json';
import {
  fetchFullCatalog,
  getLoadedSearchIndex,
} from '@/lib/catalogLoader';
import {
  createSearchIndex,
  runSmartSearch,
  type SearchableTemplate,
  type SearchIndex,
} from '@/lib/smartSearch';
import { resolveTemplateUrl } from '@/lib/urlResolver';

const SUGGESTED_QUERIES = [
  'y2k gaming',
  'dark gold architect',
  'cream minimal doctor',
  'brutalist 3d',
  'retro arcade',
  'neon green fitness',
];

interface SearchCommandModalProps {
  open: boolean;
  onClose: () => void;
}

export default function SearchCommandModal({ open, onClose }: SearchCommandModalProps) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [searchIndex, setSearchIndex] = useState<SearchIndex<SearchableTemplate> | null>(() =>
    getLoadedSearchIndex()
  );
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);

    let cancelled = false;
    if (!getLoadedSearchIndex()) {
      Promise.resolve().then(() => {
        if (!cancelled) setLoading(true);
      });
      fetchFullCatalog()
        .then((items) => {
          if (cancelled) return;
          setSearchIndex(getLoadedSearchIndex() || createSearchIndex(items));
          setLoading(false);
        })
        .catch(() => {
          if (!cancelled) setLoading(false);
        });
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      cancelled = true;
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const result = useMemo(() => {
    if (!searchIndex) {
      return {
        rawQuery: query,
        mode: 'idle' as const,
        terms: [],
        corrections: [],
        strictMatches: [],
        partialMatches: [],
        fallbackMatches: [],
        suggestedQueries: SUGGESTED_QUERIES,
      };
    }
    return runSmartSearch(searchIndex, query);
  }, [searchIndex, query]);

  if (!open) return null;

  const list = (
    result.strictMatches.length > 0
      ? result.strictMatches
      : result.partialMatches.length > 0
        ? result.partialMatches
        : result.fallbackMatches
  ).slice(0, 8);

  const navigateToCatalog = (qVal: string) => {
    const cleaned = qVal.trim();
    onClose();
    if (typeof window !== 'undefined' && window.location.pathname.startsWith('/templates')) {
      window.dispatchEvent(new CustomEvent('pb:apply-search', { detail: cleaned }));
    } else {
      router.push(cleaned ? `/templates/?q=${encodeURIComponent(cleaned)}#catalog` : '/templates/');
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-black/75 px-4 pt-[10vh] backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Search templates"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#2d2d38] bg-[#0e0e12] shadow-2xl shadow-black/80">
        {/* Input Row */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            navigateToCatalog(query);
          }}
          className="flex items-center border-b border-[#1f1f26] px-4"
        >
          <Search className="h-5 w-5 shrink-0 text-[#e7b86b]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            data-composite-input="true"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${catalogStats.templateCount} templates by role, color, or style...`}
            autoComplete="off"
            spellCheck={false}
            className="h-14 w-full bg-transparent px-3.5 text-sm text-[#f4f4f5] placeholder-[#71717a] outline-none focus:outline-none focus-visible:outline-none sm:text-base"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="mr-1.5 flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-[#71717a] hover:bg-[#1a1a22] hover:text-[#f4f4f5]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded border border-[#272731] bg-[#16161c] px-2 py-1 font-mono text-[11px] text-[#a1a1aa] hover:text-[#f4f4f5]"
          >
            Esc
          </button>
        </form>

        {/* Body */}
        <div className="max-h-[60vh] overflow-y-auto">
          {!query.trim() ? (
            <div className="p-5">
              <p className="text-xs font-medium text-[#a1a1aa]">
                Search by visual style, color tone, profession, or stack. Typo-tolerant and strict on multi-term matches.
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {SUGGESTED_QUERIES.map((sq) => (
                  <button
                    key={sq}
                    type="button"
                    onClick={() => setQuery(sq)}
                    className="flex cursor-pointer items-center justify-between rounded-lg border border-[#1f1f26] bg-[#131318] px-3.5 py-2.5 text-left text-xs text-[#d4d4d8] transition-colors hover:border-[#3f3f4a] hover:text-[#f4f4f5]"
                  >
                    <span>{sq}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#71717a]" />
                  </button>
                ))}
              </div>
            </div>
          ) : loading ? (
            <div className="px-5 py-8 text-center font-mono text-xs text-[#71717a]">
              Loading search index ({catalogStats.templateCount} templates)...
            </div>
          ) : (
            <>
              {/* Diagnostic Strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1b1b22] bg-[#131318] px-4 py-2 text-xs">
                <div className="text-[#a1a1aa]">
                  {result.mode === 'strict' ? (
                    <>
                      <span className="font-mono font-semibold text-[#f4f4f5] tabular-nums">
                        {result.strictMatches.length}
                      </span>{' '}
                      strict {result.strictMatches.length === 1 ? 'match' : 'matches'}
                    </>
                  ) : result.mode === 'no-exact-combo' ? (
                    <span className="text-[#e7b86b]">
                      Closest matches combining {result.terms.map((t) => t.canonical).join(' + ')}
                    </span>
                  ) : (
                    <span className="text-[#e7b86b]">
                      Showing recommended templates · pick a suggested search
                    </span>
                  )}
                  {result.corrections.length > 0 && (
                    <span className="ml-2 font-mono text-[11px] text-[#71717a]">
                      ({result.corrections.map((c) => `${c.from} -> ${c.to}`).join(', ')})
                    </span>
                  )}
                </div>

                {result.mode === 'empty' && result.suggestedQueries.length > 0 ? (
                  <div className="flex flex-wrap items-center gap-1.5">
                    {result.suggestedQueries.slice(0, 4).map((sq) => (
                      <button
                        key={sq}
                        type="button"
                        onClick={() => setQuery(sq)}
                        className="cursor-pointer rounded border border-[#272731] bg-[#191920] px-2 py-0.5 font-mono text-[10.5px] text-[#d4d4d8] hover:border-[#e7b86b]"
                      >
                        {sq}
                      </button>
                    ))}
                  </div>
                ) : (
                  result.terms.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      {result.terms.map((t) => (
                        <button
                          key={t.canonical}
                          type="button"
                          onClick={() => setQuery(t.canonical)}
                          className="cursor-pointer rounded border border-[#272731] bg-[#191920] px-2 py-0.5 font-mono text-[10.5px] text-[#d4d4d8] hover:border-[#e7b86b]"
                        >
                          {t.canonical} ({t.matchCount})
                        </button>
                      ))}
                    </div>
                  )
                )}
              </div>

              {list.length > 0 ? (
                <ul className="divide-y divide-[#1a1a20]">
                  {list.map((m) => {
                    const pal = m.item.palette || { bg: '#131318', fg: '#f4f4f5', accent: '#e7b86b' };
                    const resolved = resolveTemplateUrl(m.item);
                    return (
                      <li
                        key={m.item.id}
                        className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-[#15151b]"
                      >
                        <button
                          type="button"
                          onClick={() => navigateToCatalog(m.item.name)}
                          className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left"
                        >
                          <span
                            className="flex h-7 w-7 shrink-0 overflow-hidden rounded-md border border-[#2c2c36]"
                            aria-hidden="true"
                          >
                            <span className="h-full w-1/2" style={{ backgroundColor: pal.bg }} />
                            <span className="h-full w-1/2" style={{ backgroundColor: pal.accent }} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-medium text-[#f4f4f5]">
                              {m.item.name}
                            </span>
                            <span className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-[#71717a]">
                              <span>{m.item.role || m.item.category}</span>
                              <span>·</span>
                              <span className="font-mono text-[#a1a1aa]">
                                {m.reasons.slice(0, 3).join(', ')}
                              </span>
                              {!m.exactAll && m.missingConcepts.length > 0 && (
                                <span className="rounded border border-amber-500/30 bg-amber-500/10 px-1.5 font-mono text-[10px] text-amber-300">
                                  missing {m.missingConcepts.join(', ')}
                                </span>
                              )}
                            </span>
                          </span>
                        </button>
                        {resolved.isAvailable && resolved.previewUrl && (
                          <a
                            href={resolved.previewUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={`Open ${m.item.name}`}
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#24242c] text-[#a1a1aa] hover:border-[#3f3f4a] hover:text-[#f4f4f5]"
                          >
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="px-5 py-8 text-center text-xs text-[#a1a1aa]">
                  No templates match &ldquo;{query}&rdquo;. Try combining a color, aesthetic, or role.
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        {query.trim() && (result.strictMatches.length > 0 || result.partialMatches.length > 0) && (
          <button
            type="button"
            onClick={() => navigateToCatalog(query)}
            className="flex w-full cursor-pointer items-center justify-between border-t border-[#1f1f26] bg-[#141419] px-4 py-3 text-xs font-medium text-[#f4f4f5] hover:bg-[#191922]"
          >
            <span>
              {result.mode === 'strict'
                ? `Show all ${result.strictMatches.length} matches in catalog`
                : 'View partial matches in catalog'}
            </span>
            <span className="font-mono text-[11px] text-[#71717a]">Enter</span>
          </button>
        )}
      </div>
    </div>
  );
}

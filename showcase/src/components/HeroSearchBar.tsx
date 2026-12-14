'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Search, X } from 'lucide-react';
import {
  createSearchIndex,
  runSmartSearch,
  type SearchableTemplate,
  type SearchIndex,
} from '@/lib/smartSearch';
import { resolveTemplateUrl } from '@/lib/urlResolver';

const QUICK_EXAMPLES = [
  'y2k gaming',
  'dark gold architect',
  'cream minimal doctor',
  'brutalist 3d',
  'neon green fitness',
];

interface HeroSearchBarProps {
  query: string;
  totalCount: number;
  catalog: SearchableTemplate[];
  searchIndex: SearchIndex<SearchableTemplate> | null;
  catalogLoading: boolean;
  onFocusLoad: () => void;
  onQueryChange: (value: string) => void;
  onSubmitToCatalog: (value: string) => void;
}

export default function HeroSearchBar({
  query,
  totalCount,
  catalog,
  searchIndex,
  catalogLoading,
  onFocusLoad,
  onQueryChange,
  onSubmitToCatalog,
}: HeroSearchBarProps) {
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const fallbackIndex = useMemo(
    () => (searchIndex ? null : createSearchIndex(catalog)),
    [searchIndex, catalog]
  );
  const activeIndex = searchIndex || fallbackIndex!;

  const result = useMemo(
    () => runSmartSearch(activeIndex, query),
    [activeIndex, query]
  );

  const previewList = useMemo(
    () =>
      (result.strictMatches.length > 0 ? result.strictMatches : result.partialMatches).slice(0, 6),
    [result]
  );

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOpen(false);
    onSubmitToCatalog(query);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setOpen(false);
      inputRef.current?.blur();
      return;
    }
    if (e.key === 'ArrowDown' && previewList.length > 0) {
      e.preventDefault();
      setOpen(true);
      setActiveIdx((prev) => (prev + 1) % previewList.length);
      return;
    }
    if (e.key === 'ArrowUp' && previewList.length > 0) {
      e.preventDefault();
      setOpen(true);
      setActiveIdx((prev) => (prev - 1 + previewList.length) % previewList.length);
    }
  };

  const showDropdown = open && query.trim().length > 0;

  return (
    <div ref={containerRef} className="relative mt-8 max-w-2xl">
      <form
        onSubmit={handleSubmit}
        role="search"
        aria-label="Search portfolio templates"
        className="group relative flex items-center rounded-xl border border-[#32323e] bg-[#121217] transition-colors focus-within:border-[#e7b86b]"
      >
        <Search
          className="pointer-events-none ml-4 h-5 w-5 shrink-0 text-[#a1a1aa] transition-colors group-focus-within:text-[#e7b86b]"
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onFocus={() => {
            onFocusLoad();
            setOpen(true);
          }}
          onChange={(e) => {
            onFocusLoad();
            onQueryChange(e.target.value);
            setActiveIdx(0);
            setOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder={`Search ${totalCount} templates by style, color, role, or vibe...`}
          role="combobox"
          aria-label="Search templates by style, color, role, or keyword"
          aria-expanded={showDropdown}
          aria-controls="hero-search-listbox"
          aria-autocomplete="list"
          autoComplete="off"
          spellCheck={false}
          className="h-14 w-full bg-transparent px-3.5 text-sm text-[#f4f4f5] placeholder-[#71717a] outline-none sm:text-[15px]"
        />

        {query && (
          <button
            type="button"
            onClick={() => {
              onQueryChange('');
              setActiveIdx(0);
              inputRef.current?.focus();
            }}
            aria-label="Clear search query"
            className="mr-1.5 flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-[#71717a] transition-colors hover:bg-[#1e1e26] hover:text-[#f4f4f5]"
          >
            <X className="h-4 w-4" />
          </button>
        )}

        <kbd className="mr-2 hidden shrink-0 rounded border border-[#2a2a34] bg-[#18181f] px-1.5 py-0.5 font-mono text-[11px] text-[#71717a] sm:inline-block">
          /
        </kbd>

        <button
          type="submit"
          className="mr-2 inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-[#f4f4f5] px-4 text-xs font-medium text-[#09090b] transition-colors hover:bg-white sm:text-sm"
        >
          <span>Search</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </form>

      {/* Quiet inline prompt examples (not a pill wall) */}
      <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#71717a]">
        <span>Try:</span>
        {QUICK_EXAMPLES.map((example) => (
          <button
            key={example}
            type="button"
            onClick={() => {
              onFocusLoad();
              onSubmitToCatalog(example);
              setOpen(false);
            }}
            className="cursor-pointer text-[#a1a1aa] underline decoration-[#2c2c36] underline-offset-4 transition-colors hover:text-[#f4f4f5] hover:decoration-[#e7b86b]"
          >
            {example}
          </button>
        ))}
      </div>

      {/* Live Semantic Preview Dropdown */}
      {showDropdown && (
        <div
          id="hero-search-listbox"
          role="listbox"
          aria-label="Instant search matches"
          className="absolute left-0 right-0 top-[60px] z-40 overflow-hidden rounded-xl border border-[#2c2c36] bg-[#101014] shadow-2xl shadow-black/60"
        >
          {/* Status / Typo Correction Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1f1f26] bg-[#141419] px-4 py-2.5 text-xs">
            <div className="flex flex-wrap items-center gap-2 text-[#a1a1aa]">
              {catalogLoading ? (
                <span className="font-mono text-[#71717a]">Indexing all {totalCount} templates...</span>
              ) : result.mode === 'strict' ? (
                <span>
                  <span className="font-mono font-medium text-[#f4f4f5] tabular-nums">
                    {result.strictMatches.length}
                  </span>{' '}
                  strict {result.strictMatches.length === 1 ? 'match' : 'matches'}
                </span>
              ) : result.mode === 'no-exact-combo' ? (
                <span className="text-[#e7b86b]">
                  0 exact matches combining {result.terms.map((t) => t.canonical).join(' + ')}
                </span>
              ) : (
                <span className="text-[#a1a1aa]">No matching templates found</span>
              )}

              {result.corrections.length > 0 && (
                <span className="font-mono text-[11px] text-[#71717a]">
                  ({result.corrections.map((c) => `${c.from} -> ${c.to}`).join(', ')})
                </span>
              )}
            </div>

            {result.terms.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                {result.terms.map((t) => (
                  <button
                    key={t.canonical}
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      onQueryChange(t.canonical);
                      setActiveIdx(0);
                    }}
                    className="cursor-pointer rounded border border-[#272731] bg-[#191920] px-2 py-0.5 font-mono text-[10.5px] text-[#d4d4d8] hover:border-[#e7b86b]"
                  >
                    {t.canonical} ({t.matchCount})
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Match Rows */}
          {previewList.length > 0 ? (
            <ul className="divide-y divide-[#1a1a20]">
              {previewList.map((m, idx) => {
                const pal = m.item.palette || { bg: '#131318', fg: '#f4f4f5', accent: '#e7b86b' };
                const resolved = resolveTemplateUrl(m.item);
                const isSelected = idx === activeIdx;
                return (
                  <li
                    key={m.item.id}
                    role="option"
                    aria-selected={isSelected}
                    className={`flex items-center justify-between gap-3 px-4 py-2.5 transition-colors ${
                      isSelected ? 'bg-[#18181f]' : 'hover:bg-[#15151b]'
                    }`}
                  >
                    <button
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
                        setOpen(false);
                        onSubmitToCatalog(m.item.name);
                      }}
                      className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left"
                    >
                      {/* Real Extracted 3-Tone Palette Chip */}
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
                          <span className="truncate">{m.item.role || m.item.category}</span>
                          <span>·</span>
                          <span className="font-mono text-[#a1a1aa]">
                            {m.reasons.slice(0, 3).join(', ')}
                          </span>
                          {!m.exactAll && m.missingConcepts.length > 0 && (
                            <span className="rounded border border-amber-500/30 bg-amber-500/10 px-1.5 py-0.2 font-mono text-[10px] text-amber-300">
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
                        onMouseDown={(e) => e.preventDefault()}
                        title={`Open ${m.item.name} live`}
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
            <div className="px-4 py-5 text-xs text-[#a1a1aa]">
              No templates match &ldquo;{query}&rdquo;. Try searching a color (`dark`, `cream`, `gold`, `neon`),
              a design style (`y2k`, `brutalist`, `minimal`, `3d`, `retro`), or a profession (`doctor`, `gaming`, `architect`).
            </div>
          )}

          {/* Footer CTA */}
          {(result.strictMatches.length > 0 || result.partialMatches.length > 0) && (
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                setOpen(false);
                onSubmitToCatalog(query);
              }}
              className="flex w-full cursor-pointer items-center justify-between border-t border-[#1f1f26] bg-[#141419] px-4 py-2.5 text-xs font-medium text-[#f4f4f5] hover:bg-[#191922]"
            >
              <span>
                {result.mode === 'strict'
                  ? `View all ${result.strictMatches.length} matching templates in catalog`
                  : `Inspect partial matches and filter options in catalog`}
              </span>
              <span className="font-mono text-[11px] text-[#71717a]">Enter</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}

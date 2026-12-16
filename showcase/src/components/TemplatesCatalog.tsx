/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { ArrowUpRight, Eye, Search, Star, X } from 'lucide-react';
import catalogStats from '@/data/catalog-stats.json';
import featuredTemplates from '@/data/featured-templates.json';
import HeroSearchBar from '@/components/HeroSearchBar';
import TemplatePreviewModal from '@/components/TemplatePreviewModal';
import { useAuth } from '@/context/AuthContext';
import { getFirebaseDb } from '@/lib/firebase';
import { resolveTemplateUrl } from '@/lib/urlResolver';
import {
  fetchFullCatalog,
  getLoadedCatalog,
  getLoadedSearchIndex,
} from '@/lib/catalogLoader';
import {
  createSearchIndex,
  runSmartSearch,
  type SearchIndex,
  type SearchMatch,
} from '@/lib/smartSearch';

const CATEGORY_META_MAP: Record<string, { label: string; color: string }> = Object.fromEntries(
  (catalogStats.categoriesMeta || []).map((c) => [c.id, { label: c.label, color: c.color }])
);

const CATEGORY_LABELS: Record<string, string> = {
  All: 'All templates',
  saved: 'Saved',
  ...Object.fromEntries((catalogStats.categoriesMeta || []).map((c) => [c.id, c.label])),
};

const ALL_CATEGORIES: string[] = [
  'All',
  'saved',
  ...(catalogStats.categoriesMeta || []).map((c) => c.id),
];

const COLLECTION_FILTERS = [
  'All collections',
  'Recently added',
  'Flagship & New Wave',
  'Core Library',
  'Community Hosted',
  'Festival & Puja',
  'Interactive 3D',
  'Genre Lab',
];

const COLLECTION_TAG_MAP: Record<string, string[]> = {
  'Flagship & New Wave': ['flagship', 'new-wave'],
  'Core Library': ['core'],
  'Community Hosted': ['community'],
  'Festival & Puja': ['festival'],
  'Interactive 3D': ['collection'],
  'Genre Lab': ['genre-lab'],
};

const STYLE_FILTERS: Array<{ label: string; tag: string }> = [
  { label: 'All styles', tag: 'all' },
  { label: '3D & WebGL', tag: '3d-webgl' },
  { label: 'Photo Editorial', tag: 'photo-editorial' },
  { label: 'Canvas Interactive', tag: 'canvas-interactive' },
  { label: 'GSAP Motion', tag: 'gsap-motion' },
  { label: 'Web Audio', tag: 'web-audio' },
];

const STACK_FILTERS = ['All stacks', 'HTML/CSS/JS', 'React', 'Next.js', 'Vue'];
const STRUCTURE_FILTERS = ['All structures', 'Single-page', 'Multi-page'];
const SORT_OPTIONS = ['Best match', 'Featured', 'Recently added', 'Name A-Z', 'Name Z-A', 'Category', 'Stack', 'Role A-Z'];

const CATEGORY_DOT_COLORS: Record<string, string> = Object.fromEntries(
  Object.entries(CATEGORY_META_MAP).map(([id, meta]) => [id, meta.color])
);

export interface CatalogTemplate {
  id: string;
  name: string;
  role?: string;
  roleSlug?: string;
  category: string;
  subCategory?: string;
  subCategoryLabel?: string;
  aliases?: string[];
  stack: string;
  libraries?: string[];
  theme?: string;
  tags?: string[];
  path: string;
  headline?: string;
  palette?: { bg: string; fg: string; accent: string };
  description?: string;
  tone?: string;
  colors?: string[];
  styles?: string[];
  keywords?: string[];
  registeredAt?: string;
  platform?: string;
  framework?: string;
  rendering?: string;
  profession?: string;
  deployment?: Record<string, any>;
  contributor?: Record<string, any>;
  source?: { repository?: string };
}

function getLuminance(hex: string): number {
  const m = (hex || '').trim().match(/^#([0-9a-f]{6})$/i);
  if (!m) return 0.1;
  const n = m[1];
  const r = parseInt(n.slice(0, 2), 16) / 255;
  const g = parseInt(n.slice(2, 4), 16) / 255;
  const b = parseInt(n.slice(4, 6), 16) / 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

interface PoolConfig {
  enabled: boolean;
  maxCached: number;
  maxHeavy3d: number;
  maxConcurrent: number;
  stepDelayMs: number;
}

/**
 * Stable Non-Thrashing Preview Pool
 * Hard invariant: NEVER evicts an active visible card, preventing infinite reload loops.
 * Off by default so browsing stays instant and zero-reload; user can opt in via toolbar toggle.
 */
class StablePreviewPool {
  private queue: string[] = [];
  private loadingIds = new Set<string>();
  private mountedIds: string[] = [];
  private loadedIds = new Set<string>();
  private heavy3dMap = new Map<string, boolean>();
  private visibleIds = new Set<string>();
  private listeners = new Map<string, () => void>();
  private safetyTimers = new Map<string, ReturnType<typeof setTimeout>>();

  private enabled = false;
  private maxCached = 24;
  private maxHeavy3d = 6;
  private maxConcurrent = 2;
  private stepDelayMs = 140;
  private readonly loadTimeoutMs = 6000;

  configure(cfg: PoolConfig) {
    this.enabled = cfg.enabled;
    this.maxCached = cfg.maxCached;
    this.maxHeavy3d = cfg.maxHeavy3d;
    this.maxConcurrent = cfg.maxConcurrent;
    this.stepDelayMs = cfg.stepDelayMs;

    if (!this.enabled) {
      this.clearAllTimers();
      this.queue = [];
      this.loadingIds.clear();
      this.mountedIds = [];
      this.loadedIds.clear();
    } else {
      for (const id of Array.from(this.visibleIds)) {
        if (!this.mountedIds.includes(id) && !this.queue.includes(id)) {
          this.queue.push(id);
        }
      }
      this.pump();
    }
    this.notifyAll();
  }

  private clearAllTimers() {
    for (const timer of this.safetyTimers.values()) {
      clearTimeout(timer);
    }
    this.safetyTimers.clear();
  }

  subscribe(id: string, fn: () => void): () => void {
    this.listeners.set(id, fn);
    return () => {
      this.listeners.delete(id);
      this.setVisible(id, false, false);
    };
  }

  private notify(id: string) {
    const fn = this.listeners.get(id);
    if (fn) fn();
  }

  private notifyAll() {
    this.listeners.forEach((fn) => fn());
  }

  getState(id: string): { mounted: boolean; loaded: boolean; loading: boolean; queued: boolean } {
    return {
      mounted: this.mountedIds.includes(id) || this.loadingIds.has(id),
      loaded: this.loadedIds.has(id),
      loading: this.loadingIds.has(id),
      queued: this.queue.includes(id),
    };
  }

  setVisible(id: string, visible: boolean, is3d = false) {
    this.heavy3dMap.set(id, is3d);
    if (visible) {
      this.visibleIds.add(id);
      if (!this.enabled) return;

      if (this.mountedIds.includes(id)) {
        // Refresh LRU position without unmounting
        this.mountedIds = [...this.mountedIds.filter((x) => x !== id), id];
        return;
      }
      if (!this.loadingIds.has(id) && !this.queue.includes(id)) {
        this.queue.push(id);
      }
      this.notify(id);
      this.pump();
    } else {
      this.visibleIds.delete(id);
      if (this.queue.includes(id)) {
        this.queue = this.queue.filter((x) => x !== id);
        this.notify(id);
      }
    }
  }

  private evictOffscreenIfOverCap(incomingIs3d: boolean) {
    if (incomingIs3d) {
      const offscreen3d = this.mountedIds.filter(
        (x) => !this.visibleIds.has(x) && !this.loadingIds.has(x) && this.heavy3dMap.get(x)
      );
      let total3d = this.mountedIds.filter((x) => this.heavy3dMap.get(x)).length;
      for (const victim of offscreen3d) {
        if (total3d < this.maxHeavy3d) break;
        this.removeMounted(victim);
        total3d--;
      }
    }

    const offscreen = this.mountedIds.filter(
      (x) => !this.visibleIds.has(x) && !this.loadingIds.has(x)
    );
    for (const victim of offscreen) {
      if (this.mountedIds.length < this.maxCached) break;
      this.removeMounted(victim);
    }
  }

  private removeMounted(id: string) {
    this.mountedIds = this.mountedIds.filter((x) => x !== id);
    this.loadedIds.delete(id);
    this.notify(id);
  }

  private pump() {
    if (!this.enabled) return;
    while (this.loadingIds.size < this.maxConcurrent && this.queue.length > 0) {
      const nextId = this.queue.shift()!;
      if (!this.visibleIds.has(nextId)) {
        this.notify(nextId);
        continue;
      }
      this.evictOffscreenIfOverCap(Boolean(this.heavy3dMap.get(nextId)));
      this.loadingIds.add(nextId);
      if (!this.mountedIds.includes(nextId)) {
        this.mountedIds.push(nextId);
      }
      this.notify(nextId);

      const timer = setTimeout(() => {
        this.finishCurrent(nextId);
      }, this.loadTimeoutMs);
      this.safetyTimers.set(nextId, timer);
    }
  }

  markLoaded(id: string) {
    if (this.loadingIds.has(id)) {
      this.finishCurrent(id);
    } else if (this.mountedIds.includes(id)) {
      this.loadedIds.add(id);
      this.notify(id);
    }
  }

  private finishCurrent(id: string) {
    const timer = this.safetyTimers.get(id);
    if (timer) {
      clearTimeout(timer);
      this.safetyTimers.delete(id);
    }
    this.loadingIds.delete(id);
    this.loadedIds.add(id);
    this.notify(id);
    setTimeout(() => this.pump(), this.stepDelayMs);
  }
}

const previewPool = new StablePreviewPool();

export default function TemplatesCatalog() {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState<string[]>([]);
  const [catalog, setCatalog] = useState<CatalogTemplate[]>(
    () => (getLoadedCatalog() || featuredTemplates) as CatalogTemplate[]
  );
  const [catalogStatus, setCatalogStatus] = useState<'featured' | 'loading' | 'ready' | 'error'>(
    () => (getLoadedCatalog() ? 'ready' : 'featured')
  );
  const [liveGridEnabled, setLiveGridEnabled] = useState(false);
  const [previewModalTemplate, setPreviewModalTemplate] = useState<CatalogTemplate | null>(null);

  const catalogRef = useRef<HTMLElement | null>(null);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const initialBatchSizeRef = useRef(24);

  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeRole, setActiveRole] = useState('All roles');
  const [activeStyle, setActiveStyle] = useState('all');
  const [activeStack, setActiveStack] = useState('All stacks');
  const [activeStructure, setActiveStructure] = useState('All structures');
  const [activeCollection, setActiveCollection] = useState('All collections');
  const [sortBy, setSortBy] = useState('Featured');
  const [displayCount, setDisplayCount] = useState(24);

  const searchIndex = useMemo<SearchIndex<CatalogTemplate>>(() => {
    const loaded = getLoadedCatalog();
    const sharedIdx = getLoadedSearchIndex();
    if (loaded && sharedIdx && catalog === loaded) {
      return sharedIdx as SearchIndex<CatalogTemplate>;
    }
    return createSearchIndex(catalog);
  }, [catalog]);

  const ensureFullCatalog = useCallback(() => {
    const existing = getLoadedCatalog();
    if (existing) {
      setCatalog(existing as CatalogTemplate[]);
      setCatalogStatus('ready');
      return;
    }
    setCatalogStatus((prev) => (prev === 'ready' ? 'ready' : 'loading'));
    fetchFullCatalog()
      .then((items) => {
        setCatalog(items as CatalogTemplate[]);
        setCatalogStatus('ready');
      })
      .catch(() => {
        setCatalogStatus('error');
      });
  }, []);

  // Load full catalog immediately in idle frame after hydration
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const raf = requestAnimationFrame(() => ensureFullCatalog());
    return () => cancelAnimationFrame(raf);
  }, [ensureFullCatalog]);

  // Configure StablePreviewPool cleanly only when user enables Live grid previews
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const vw = window.innerWidth;
    const cores = navigator.hardwareConcurrency || 4;
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory || 4;
    const conn = (navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }).connection;
    const isConstrained = Boolean(
      vw < 768 ||
        cores <= 2 ||
        memory <= 2 ||
        conn?.saveData ||
        conn?.effectiveType === '2g' ||
        conn?.effectiveType === 'slow-2g'
    );

    previewPool.configure({
      enabled: liveGridEnabled,
      maxCached: isConstrained ? 8 : 24,
      maxHeavy3d: isConstrained ? 2 : 6,
      maxConcurrent: isConstrained ? 1 : 2,
      stepDelayMs: isConstrained ? 260 : 120,
    });
  }, [liveGridEnabled]);

  useEffect(() => {
    let cancelled = false;
    const local = localStorage.getItem('foliohub_favorites');
    let localFavs: string[] = [];
    if (local) {
      try {
        localFavs = JSON.parse(local);
      } catch {
        localFavs = [];
      }
    }

    if (user) {
      Promise.all([getFirebaseDb(), import('firebase/firestore')]).then(
        ([db, { collection, getDocs, doc, setDoc }]) => {
          getDocs(collection(db, 'users', user.uid, 'favorites')).then((snap) => {
            if (cancelled) return;
            const firestoreFavs = snap.docs.map((d) => d.id);
            const merged = Array.from(new Set([...localFavs, ...firestoreFavs]));
            setFavorites(merged);
            localStorage.setItem('foliohub_favorites', JSON.stringify(merged));

            localFavs.forEach((fav) => {
              if (!firestoreFavs.includes(fav)) {
                setDoc(doc(db, 'users', user.uid, 'favorites', fav), {
                  timestamp: new Date().toISOString(),
                });
              }
            });
          });
        }
      );
    } else if (localFavs.length > 0) {
      Promise.resolve().then(() => {
        if (!cancelled) setFavorites(localFavs);
      });
    }

    return () => {
      cancelled = true;
    };
  }, [user]);

  const toggleFavorite = useCallback(
    (templateName: string, templatePath: string) => {
      setFavorites((prev) => {
        const isFav = prev.includes(templateName);
        const newFavs = isFav ? prev.filter((f) => f !== templateName) : [...prev, templateName];
        localStorage.setItem('foliohub_favorites', JSON.stringify(newFavs));

        if (user) {
          Promise.all([getFirebaseDb(), import('firebase/firestore')]).then(
            ([db, { doc, setDoc, deleteDoc }]) => {
              const docRef = doc(db, 'users', user.uid, 'favorites', templateName);
              if (isFav) {
                deleteDoc(docRef);
              } else {
                setDoc(docRef, {
                  name: templateName,
                  path: templatePath,
                  timestamp: new Date().toISOString(),
                });
              }
            }
          );
        }
        return newFavs;
      });
    },
    [user]
  );

  const resetPagination = useCallback(() => {
    setDisplayCount(initialBatchSizeRef.current);
  }, []);

  const handleCategoryChange = useCallback(
    (cat: string) => {
      ensureFullCatalog();
      setActiveCategory(cat);
      setActiveRole('All roles');
      resetPagination();
    },
    [ensureFullCatalog, resetPagination]
  );

  const handleQueryChange = useCallback(
    (value: string) => {
      ensureFullCatalog();
      setQuery(value);
      resetPagination();
    },
    [ensureFullCatalog, resetPagination]
  );

  const applySearchAndScroll = useCallback(
    (value: string) => {
      ensureFullCatalog();
      setQuery(value);
      if (value.trim()) setSortBy('Best match');
      resetPagination();
      const el = catalogRef.current;
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [ensureFullCatalog, resetPagination]
  );

  // Sync URL query params (?q=, ?category=, ?collection=) and Cmd+K events
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const initialQ = params.get('q');
    const initialCat = params.get('category');
    const initialCol = params.get('collection');

    Promise.resolve().then(() => {
      if (initialCat && ALL_CATEGORIES.includes(initialCat)) {
        setActiveCategory(initialCat);
      }
      if (initialCol && COLLECTION_FILTERS.includes(initialCol)) {
        setActiveCollection(initialCol);
      }
      if (initialQ && initialQ.trim()) {
        setQuery(initialQ.trim());
        setSortBy('Best match');
      }
    });

    const onGlobalSearch = (ev: Event) => {
      const detail = (ev as CustomEvent<string>).detail ?? '';
      applySearchAndScroll(detail);
    };
    window.addEventListener('pb:apply-search', onGlobalSearch);
    return () => window.removeEventListener('pb:apply-search', onGlobalSearch);
  }, [applySearchAndScroll]);

  const visibleCategories = useMemo(() => {
    const present = new Set(catalogStats.categories);
    return ALL_CATEGORIES.filter(
      (cat) => cat === 'All' || cat === 'saved' || present.has(cat)
    );
  }, []);

  const visibleCollections = useMemo(() => {
    const presentTags = new Set(catalogStats.presentTags);
    return COLLECTION_FILTERS.filter((col) => {
      if (col === 'All collections' || col === 'Recently added') return true;
      const required = COLLECTION_TAG_MAP[col] || [];
      return required.some((tag) => presentTags.has(tag));
    });
  }, []);

  const roleOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const t of catalog) {
      if (activeCategory !== 'All' && activeCategory !== 'saved' && t.category !== activeCategory) {
        continue;
      }
      const r = t.role || t.roleSlug || '';
      if (r) counts.set(r, (counts.get(r) || 0) + 1);
    }
    return Array.from(counts.entries()).sort((a, b) => a[0].localeCompare(b[0]));
  }, [catalog, activeCategory]);

  const searchResult = useMemo(
    () => runSmartSearch(searchIndex, query),
    [searchIndex, query]
  );

  const passesFacets = useCallback(
    (t: CatalogTemplate) => {
      if (activeCategory === 'saved') {
        if (!favorites.includes(t.name)) return false;
      } else if (activeCategory !== 'All' && t.category !== activeCategory) {
        return false;
      }

      if (activeRole !== 'All roles' && (t.role || '') !== activeRole) {
        return false;
      }

      const tags = t.tags || [];
      if (activeStyle !== 'all' && !tags.includes(activeStyle)) {
        return false;
      }

      const colTags = COLLECTION_TAG_MAP[activeCollection];
      const matchesCollection =
        activeCollection === 'All collections' ||
        (activeCollection === 'Recently added'
          ? Boolean(t.registeredAt && t.registeredAt >= catalogStats.recentCutoffDate)
          : colTags
            ? colTags.some((ct) => tags.includes(ct))
            : true);
      const matchesStack = activeStack === 'All stacks' || t.stack === activeStack;
      const matchesStructure =
        activeStructure === 'All structures' ||
        (activeStructure === 'Single-page' && tags.includes('single-page')) ||
        (activeStructure === 'Multi-page' && tags.includes('multi-page'));

      return matchesCollection && matchesStack && matchesStructure;
    },
    [
      activeCategory,
      activeRole,
      activeStyle,
      activeCollection,
      activeStack,
      activeStructure,
      favorites,
    ]
  );

  const filtered = useMemo<CatalogTemplate[]>(() => {
    const hasQuery = Boolean(query.trim());
    let list: CatalogTemplate[];

    if (hasQuery) {
      list = searchResult.strictMatches
        .map((m) => m.item)
        .filter(passesFacets);
    } else {
      list = catalog.filter(passesFacets);
    }

    const catOrder = [
      'creative', 'technical', 'gaming', 'transport-aviation', 'startup', 'festival',
      'engineering', 'research', 'educator', 'medical', 'wellness-sports', 'agriculture',
      'construction-trades', 'business', 'law-public', 'music', 'retail', 'services',
    ];
    const sorted = [...list];

    if (hasQuery && (sortBy === 'Best match' || sortBy === 'Featured')) {
      return sorted;
    }

    if (sortBy === 'Featured' || sortBy === 'Best match') {
      sorted.sort((a, b) => {
        const aFlag = (a.tags || []).includes('flagship') ? 0 : 1;
        const bFlag = (b.tags || []).includes('flagship') ? 0 : 1;
        if (aFlag !== bFlag) return aFlag - bFlag;
        const aNew = (a.tags || []).includes('new-wave') ? 0 : 1;
        const bNew = (b.tags || []).includes('new-wave') ? 0 : 1;
        if (aNew !== bNew) return aNew - bNew;
        return (a.name || '').localeCompare(b.name || '');
      });
    } else if (sortBy === 'Recently added') {
      sorted.sort(
        (a, b) =>
          (b.registeredAt || '').localeCompare(a.registeredAt || '') ||
          (a.name || '').localeCompare(b.name || '')
      );
    } else if (sortBy === 'Name A-Z') {
      sorted.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
    } else if (sortBy === 'Name Z-A') {
      sorted.sort((a, b) => (b.name || '').localeCompare(a.name || ''));
    } else if (sortBy === 'Category') {
      sorted.sort(
        (a, b) =>
          (catOrder.indexOf(a.category) + 1 || 99) - (catOrder.indexOf(b.category) + 1 || 99) ||
          (a.name || '').localeCompare(b.name || '')
      );
    } else if (sortBy === 'Stack') {
      sorted.sort(
        (a, b) =>
          (a.stack || '').localeCompare(b.stack || '') ||
          (a.name || '').localeCompare(b.name || '')
      );
    } else if (sortBy === 'Role A-Z') {
      sorted.sort((a, b) => (a.role || '').localeCompare(b.role || ''));
    }
    return sorted;
  }, [catalog, query, searchResult, passesFacets, sortBy]);

  const partialFilteredMatches = useMemo<SearchMatch<CatalogTemplate>[]>(() => {
    if (searchResult.mode !== 'no-exact-combo') return [];
    return searchResult.partialMatches.filter((m) => passesFacets(m.item));
  }, [searchResult, passesFacets]);

  useEffect(() => {
    const node = loadMoreRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    if (displayCount >= filtered.length && catalogStatus === 'ready') return;

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        ensureFullCatalog();
        setDisplayCount((prev) => prev + initialBatchSizeRef.current);
      },
      { rootMargin: '240px 0px', threshold: 0.05 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [displayCount, filtered.length, catalogStatus, ensureFullCatalog]);

  const resetAllFilters = useCallback(() => {
    setQuery('');
    setActiveCategory('All');
    setActiveRole('All roles');
    setActiveStyle('all');
    setActiveStack('All stacks');
    setActiveStructure('All structures');
    setActiveCollection('All collections');
    setSortBy('Featured');
    resetPagination();
  }, [resetPagination]);

  const hasActiveFilters =
    Boolean(query) ||
    activeCategory !== 'All' ||
    activeRole !== 'All roles' ||
    activeStyle !== 'all' ||
    activeCollection !== 'All collections' ||
    activeStack !== 'All stacks' ||
    activeStructure !== 'All structures';

  const displayedTotalCount = hasActiveFilters ? filtered.length : catalogStats.templateCount;

  return (
    <div className="mx-auto max-w-[1400px] px-5 pb-20 pt-10 sm:px-6 sm:pt-12">
      {/* Top Catalog Intro + Search */}
      <div className="border-b border-[#1f1f24] pb-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h1 className="text-3xl font-semibold tracking-[-0.03em] text-[#f4f4f5] sm:text-4xl">
              {catalogStats.templateCount} portfolio templates across {catalogStats.industryCount} industries
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
              Search by profession, color palette, layout style, or framework. Click any card for an instant live preview or open the deployed site directly.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setLiveGridEnabled((v) => !v)}
            aria-pressed={liveGridEnabled}
            className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors ${
              liveGridEnabled
                ? 'border-[#e7b86b]/70 bg-[#e7b86b]/12 text-[#f4f4f5]'
                : 'border-[#272731] bg-[#111116] text-[#d4d4d8] hover:border-[#3f3f4a]'
            }`}
          >
            <Eye className="h-3.5 w-3.5 text-[#e7b86b]" />
            <span>Live grid previews: {liveGridEnabled ? 'On' : 'Off (bandwidth saver)'}</span>
          </button>
        </div>

        <HeroSearchBar
          query={query}
          totalCount={catalogStats.templateCount}
          catalog={catalog}
          searchIndex={searchIndex}
          catalogLoading={catalogStatus === 'loading'}
          onFocusLoad={ensureFullCatalog}
          onQueryChange={handleQueryChange}
          onSubmitToCatalog={applySearchAndScroll}
        />
      </div>

      {/* Filter Section */}
      <section ref={catalogRef} id="catalog" className="pt-7">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-1.5">
          {visibleCategories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[#f4f4f5] bg-[#f4f4f5] text-[#09090b]'
                    : 'border-[#1f1f24] bg-[#111114] text-[#a1a1aa] hover:border-[#34343e] hover:text-[#f4f4f5]'
                }`}
              >
                {cat === 'saved' && (
                  <Star
                    className={`h-3.5 w-3.5 ${active ? 'fill-[#09090b] text-[#09090b]' : ''}`}
                  />
                )}
                <span>{CATEGORY_LABELS[cat] || cat}</span>
                {cat === 'saved' && favorites.length > 0 && (
                  <span className="font-mono text-[11px] tabular-nums opacity-75">
                    ({favorites.length})
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Style & Facet Controls */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#1f1f24] pb-5">
          <div className="flex flex-wrap items-center gap-1.5">
            {STYLE_FILTERS.map((sf) => {
              const active = activeStyle === sf.tag;
              return (
                <button
                  key={sf.tag}
                  type="button"
                  onClick={() => {
                    ensureFullCatalog();
                    setActiveStyle(sf.tag);
                    resetPagination();
                  }}
                  className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs transition-colors ${
                    active
                      ? 'border-[#e7b86b]/60 bg-[#e7b86b]/15 text-[#f4f4f5]'
                      : 'border-[#1f1f24] bg-transparent text-[#a1a1aa] hover:border-[#34343e] hover:text-[#f4f4f5]'
                  }`}
                >
                  {sf.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative hidden sm:block">
              <Search
                className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#71717a]"
                aria-hidden="true"
              />
              <input
                type="text"
                value={query}
                onFocus={ensureFullCatalog}
                onChange={(e) => {
                  handleQueryChange(e.target.value);
                  if (e.target.value.trim()) setSortBy('Best match');
                }}
                placeholder="Quick filter..."
                className="w-40 rounded-lg border border-[#1f1f24] bg-[#111114] py-1.5 pl-8 pr-6 text-xs text-[#f4f4f5] placeholder-[#71717a] outline-none focus:border-[#52525b]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => handleQueryChange('')}
                  aria-label="Clear filter"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 cursor-pointer text-[#71717a] hover:text-white"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>

            <select
              value={activeRole}
              onFocus={ensureFullCatalog}
              onChange={(e) => {
                ensureFullCatalog();
                setActiveRole(e.target.value);
                resetPagination();
              }}
              aria-label="Filter by role"
              className="max-w-[200px] cursor-pointer rounded-lg border border-[#1f1f24] bg-[#111114] px-2.5 py-1.5 text-xs text-[#d4d4d8] outline-none focus:border-[#52525b]"
            >
              <option value="All roles">All roles ({roleOptions.length})</option>
              {roleOptions.map(([r, count]) => (
                <option key={r} value={r}>
                  {r} ({count})
                </option>
              ))}
            </select>

            <select
              value={activeCollection}
              onChange={(e) => {
                ensureFullCatalog();
                setActiveCollection(e.target.value);
                resetPagination();
              }}
              aria-label="Filter by collection"
              className="cursor-pointer rounded-lg border border-[#1f1f24] bg-[#111114] px-2.5 py-1.5 text-xs text-[#d4d4d8] outline-none focus:border-[#52525b]"
            >
              {visibleCollections.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>

            <select
              value={activeStack}
              onChange={(e) => {
                ensureFullCatalog();
                setActiveStack(e.target.value);
                resetPagination();
              }}
              aria-label="Filter by stack"
              className="cursor-pointer rounded-lg border border-[#1f1f24] bg-[#111114] px-2.5 py-1.5 text-xs text-[#d4d4d8] outline-none focus:border-[#52525b]"
            >
              {STACK_FILTERS.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>

            <select
              value={activeStructure}
              onChange={(e) => {
                ensureFullCatalog();
                setActiveStructure(e.target.value);
                resetPagination();
              }}
              aria-label="Filter by page structure"
              className="cursor-pointer rounded-lg border border-[#1f1f24] bg-[#111114] px-2.5 py-1.5 text-xs text-[#d4d4d8] outline-none focus:border-[#52525b]"
            >
              {STRUCTURE_FILTERS.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => {
                ensureFullCatalog();
                setSortBy(e.target.value);
                resetPagination();
              }}
              aria-label="Sort templates"
              className="cursor-pointer rounded-lg border border-[#2f2f38] bg-[#15151a] px-2.5 py-1.5 text-xs text-[#f4f4f5] outline-none focus:border-[#52525b]"
            >
              {SORT_OPTIONS.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Search Semantic Diagnostic Strip */}
        {query.trim().length > 0 && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#242430] bg-[#111116] px-4 py-3 text-xs">
            <div className="flex flex-wrap items-center gap-2 text-[#a1a1aa]">
              {searchResult.corrections.length > 0 && (
                <span className="text-[#f4f4f5]">
                  Corrected{' '}
                  {searchResult.corrections.map((c) => (
                    <span key={`${c.from}-${c.to}`} className="font-mono text-[#e7b86b]">
                      &ldquo;{c.from}&rdquo; to &ldquo;{c.to}&rdquo;
                    </span>
                  ))}
                  <span className="mx-1.5 text-[#3f3f4a]">·</span>
                </span>
              )}
              <span>Interpreted intent:</span>
              {searchResult.terms.map((t) => (
                <button
                  key={t.canonical}
                  type="button"
                  onClick={() => handleQueryChange(t.canonical)}
                  className="cursor-pointer rounded border border-[#2c2c38] bg-[#181820] px-2 py-0.5 font-mono text-[11px] text-[#e4e4e7] hover:border-[#e7b86b]"
                >
                  {t.canonical} ({t.matchCount})
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => handleQueryChange('')}
              className="cursor-pointer font-mono text-[11px] text-[#a1a1aa] underline decoration-[#3f3f48] underline-offset-4 hover:text-[#f4f4f5]"
            >
              Clear search
            </button>
          </div>
        )}

        {/* Results Count */}
        <div className="flex flex-wrap items-center justify-between gap-2 py-5 text-xs text-[#a1a1aa]">
          <span className="font-mono tabular-nums">
            Showing {Math.min(displayCount, displayedTotalCount)} of {displayedTotalCount}{' '}
            {hasActiveFilters ? `strict matching (${catalogStats.templateCount} total)` : 'templates'}
          </span>
          <div className="flex items-center gap-4">
            {catalogStatus === 'loading' && (
              <span className="font-mono text-[#71717a]">Syncing full index...</span>
            )}
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="cursor-pointer text-[#f4f4f5] underline decoration-[#3f3f48] underline-offset-4 hover:decoration-[#f4f4f5]"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        {/* Template Grid */}
        {filtered.length === 0 ? (
          hasActiveFilters && catalogStatus !== 'ready' && catalogStatus !== 'error' ? (
            <div className="pb-shimmer rounded-xl border border-[#1f1f24] bg-[#111114] px-6 py-16 text-center">
              <p className="text-sm text-[#a1a1aa]">
                Searching all {catalogStats.templateCount} templates...
              </p>
            </div>
          ) : searchResult.mode === 'no-exact-combo' ? (
            <div>
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 px-6 py-8">
                <p className="text-sm font-medium text-[#f4f4f5]">
                  No templates combine all terms:{' '}
                  <span className="font-mono text-[#e7b86b]">
                    {searchResult.terms.map((t) => t.canonical).join(' + ')}
                  </span>
                </p>
                <p className="mt-1.5 text-xs text-[#a1a1aa]">
                  Strict search rejects weak unrelated matches. Pick one term below to filter exact matches, or inspect the labeled partial matches underneath.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {searchResult.terms.map((t) => (
                    <button
                      key={t.canonical}
                      type="button"
                      onClick={() => handleQueryChange(t.canonical)}
                      className="cursor-pointer rounded-lg border border-[#32323e] bg-[#15151b] px-3 py-1.5 font-mono text-xs text-[#f4f4f5] hover:border-[#e7b86b]"
                    >
                      Search &ldquo;{t.canonical}&rdquo; ({t.matchCount})
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="cursor-pointer rounded-lg border border-[#24242c] px-3 py-1.5 text-xs text-[#a1a1aa] hover:text-[#f4f4f5]"
                  >
                    Clear search
                  </button>
                </div>
              </div>

              {partialFilteredMatches.length > 0 && (
                <div className="mt-8">
                  <div className="mb-4 flex items-center justify-between border-b border-[#1f1f24] pb-3">
                    <h3 className="text-sm font-medium text-[#d4d4d8]">
                      Closest partial matches (missing one or more search terms)
                    </h3>
                    <span className="font-mono text-xs text-[#71717a] tabular-nums">
                      {partialFilteredMatches.length} shown
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {partialFilteredMatches.map((m) => (
                      <CatalogTemplateCard
                        key={m.item.id || m.item.path || m.item.name}
                        template={m.item}
                        liveGridEnabled={liveGridEnabled}
                        missingConcepts={m.missingConcepts}
                        onPreview={() => setPreviewModalTemplate(m.item)}
                        onTagClick={(tag) => handleQueryChange(tag)}
                        isFavorite={favorites.includes(m.item.name)}
                        toggleFavorite={() => toggleFavorite(m.item.name, m.item.path || '')}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-xl border border-[#1f1f24] bg-[#111114] py-20 text-center">
              <p className="text-sm text-[#a1a1aa]">No templates match the active filters.</p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="mt-4 cursor-pointer rounded-lg border border-[#27272f] bg-[#17171c] px-4 py-2 text-xs font-medium text-[#f4f4f5] hover:border-[#3f3f4a]"
              >
                Clear filters
              </button>
            </div>
          )
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filtered.slice(0, displayCount).map((t) => (
                <CatalogTemplateCard
                  key={t.id || t.path || t.name}
                  template={t}
                  liveGridEnabled={liveGridEnabled}
                  onPreview={() => setPreviewModalTemplate(t)}
                  onTagClick={(tag) => handleQueryChange(tag)}
                  isFavorite={favorites.includes(t.name)}
                  toggleFavorite={() => toggleFavorite(t.name, t.path || '')}
                />
              ))}
            </div>

            {(displayCount < filtered.length || catalogStatus !== 'ready') && (
              <div ref={loadMoreRef} className="flex flex-col items-center gap-3 py-12 text-center">
                <button
                  type="button"
                  onClick={() => {
                    ensureFullCatalog();
                    setDisplayCount((prev) => prev + initialBatchSizeRef.current);
                  }}
                  className="cursor-pointer rounded-lg border border-[#27272f] bg-[#111114] px-4 py-2 font-mono text-xs text-[#d4d4d8] transition-colors hover:border-[#3f3f4a] hover:bg-[#17171c]"
                >
                  Load more templates
                </button>
              </div>
            )}
          </>
        )}
      </section>

      <TemplatePreviewModal
        template={previewModalTemplate}
        onClose={() => setPreviewModalTemplate(null)}
      />
    </div>
  );
}

function CatalogTemplateCard({
  template,
  liveGridEnabled,
  missingConcepts,
  onPreview,
  onTagClick,
  isFavorite,
  toggleFavorite,
}: {
  template: CatalogTemplate;
  liveGridEnabled: boolean;
  missingConcepts?: string[];
  onPreview: () => void;
  onTagClick: (tag: string) => void;
  isFavorite: boolean;
  toggleFavorite: () => void;
}) {
  const cardId = template.id || template.path || template.name;
  const tags = useMemo(() => template.tags || [], [template.tags]);
  const is3d = tags.includes('3d-webgl');

  const previewRef = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState(false);
  const [frameScale, setFrameScale] = useState(0.3);
  const [, setTick] = useState(0);

  const {
    previewUrl,
    displayUrlPath,
    githubUrl,
    isAvailable,
    isCommunity,
    embeddable,
    status,
    statusMessage,
    contributorGithub,
    contributorName,
    contributorUrl,
  } = resolveTemplateUrl(template);
  const targetLink = isAvailable ? previewUrl : githubUrl;
  const canStreamIframe = isAvailable && embeddable;

  useEffect(() => {
    return previewPool.subscribe(cardId, () => setTick((t) => t + 1));
  }, [cardId]);

  useEffect(() => {
    if (!canStreamIframe || !liveGridEnabled) return;
    const el = previewRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const io = new IntersectionObserver(
      (entries) => {
        const isIn = entries[0]?.isIntersecting ?? false;
        previewPool.setVisible(cardId, isIn, is3d);
      },
      { rootMargin: '140px 0px', threshold: 0.05 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      previewPool.setVisible(cardId, false, is3d);
    };
  }, [cardId, is3d, canStreamIframe, liveGridEnabled]);

  useEffect(() => {
    if (!liveGridEnabled) return;
    const el = previewRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const updateScale = () => {
      const w = el.clientWidth || 360;
      setFrameScale(w / 1280);
    };
    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, [liveGridEnabled]);

  const qState = previewPool.getState(cardId);
  const palette = template.palette || {
    bg: '#131318',
    fg: '#f4f4f5',
    accent: CATEGORY_DOT_COLORS[template.category] || '#e7b86b',
  };
  const isLight = getLuminance(palette.bg) > 0.45;
  const mutedFg = isLight ? 'rgba(24,24,27,0.68)' : 'rgba(244,244,245,0.68)';
  const subtleSurface = isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.07)';
  const subtleBorder = isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)';
  const navBarTint = isLight ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.12)';
  const headline = template.headline || template.name;
  const dotColor = CATEGORY_DOT_COLORS[template.category] || '#a1a1aa';
  const isActivelyLoading = liveGridEnabled && qState.loading && !qState.loaded;
  const isRecentlyAdded = Boolean(
    template.registeredAt && template.registeredAt >= catalogStats.recentCutoffDate
  );

  const displayTags = useMemo(() => {
    const priority = tags.filter((t) =>
      /^(flagship|new-wave|single-page|multi-page|3d-webgl|photo-editorial|canvas-interactive|web-audio|gsap-motion|collection|festival|genre-lab)/.test(
        t
      )
    );
    const rest = tags.filter((t) => !priority.includes(t) && !['html', 'css', 'js', 'core'].includes(t));
    return [...priority, ...rest].slice(0, 4);
  }, [tags]);

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group flex flex-col overflow-hidden rounded-xl border border-[#1f1f24] bg-[#111114] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#34343f] hover:shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
    >
      {/* Subtle Browser Chrome */}
      <div className="flex items-center justify-between gap-2 border-b border-[#1f1f24] bg-[#0d0d10] px-3 py-2">
        <div className="flex min-w-0 flex-1 items-center gap-1.5">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#3f3f48]" />
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#3f3f48]" />
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#3f3f48]" />
          <span className="ml-1.5 truncate font-mono text-[11px] text-[#71717a]">
            {displayUrlPath}
          </span>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded border border-[#24242c] bg-[#141418] px-2 py-0.5 font-mono text-[11px] text-[#d4d4d8]">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: dotColor }}
            aria-hidden="true"
          />
          {template.stack}
        </span>
      </div>

      {/* 16:9 Architectural Preview Stage (Click opens Preview Modal) */}
      <div
        ref={previewRef}
        role="button"
        tabIndex={0}
        onClick={onPreview}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onPreview();
          }
        }}
        aria-label={`Preview ${template.name}`}
        className={`relative aspect-[16/9] w-full cursor-pointer overflow-hidden border-b border-[#1f1f24] text-left ${
          isActivelyLoading ? (isLight ? 'pb-shimmer pb-shimmer-light' : 'pb-shimmer') : ''
        }`}
        style={{ background: palette.bg, color: palette.fg }}
      >
        <div
          className="absolute inset-0 flex flex-col justify-between p-4"
          style={{
            background: `radial-gradient(circle at 84% 16%, ${palette.accent}1f, transparent 58%), ${palette.bg}`,
          }}
        >
          <div>
            <div className="mb-2 flex items-center justify-between opacity-75" aria-hidden="true">
              <span className="h-1.5 w-12 rounded-full" style={{ background: palette.accent }} />
              <div className="flex gap-1.5">
                <span className="h-1.5 w-5 rounded-full" style={{ background: navBarTint }} />
                <span className="h-1.5 w-5 rounded-full" style={{ background: navBarTint }} />
              </div>
            </div>
            <span
              className="block font-mono text-[11px] font-medium"
              style={{ color: palette.accent }}
            >
              {template.role || template.category}
            </span>
            <div className="mt-1 line-clamp-2 max-w-[92%] text-sm font-semibold leading-snug">
              {headline}
            </div>
          </div>

          <div className="flex gap-2 opacity-65" aria-hidden="true">
            <div
              className="h-9 flex-[2] rounded"
              style={{ background: subtleSurface, border: `1px solid ${subtleBorder}` }}
            />
            <div
              className="h-9 flex-1 rounded"
              style={{ background: subtleSurface, border: `1px solid ${subtleBorder}` }}
            />
          </div>

          <div className="flex items-center justify-between font-mono text-[11px]">
            <span style={{ color: mutedFg }}>
              {!isAvailable
                ? 'Source code only'
                : !embeddable
                  ? 'External live site'
                  : liveGridEnabled
                    ? isActivelyLoading
                      ? 'Loading live preview...'
                      : qState.queued
                        ? 'Queued...'
                        : 'Live preview ready'
                    : 'Click to preview live'}
            </span>
            <span style={{ color: palette.accent }}>
              {!embeddable && isAvailable ? 'External' : 'Preview'}
            </span>
          </div>
        </div>

        {/* Optional Grid Live Iframe (only when user enables Live grid previews) */}
        {liveGridEnabled && qState.mounted && canStreamIframe && (
          <iframe
            src={previewUrl}
            title={template.name}
            onLoad={() => previewPool.markLoaded(cardId)}
            sandbox="allow-scripts allow-same-origin"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: 1280,
              height: 720,
              border: 'none',
              pointerEvents: 'none',
              transform: `scale(${frameScale})`,
              transformOrigin: 'top left',
              background: palette.bg,
              opacity: qState.loaded ? 1 : 0,
              transition: 'opacity 0.35s ease',
              zIndex: 3,
            }}
          />
        )}

        {hovered && (
          <div className="pointer-events-none absolute bottom-2.5 right-2.5 z-10 inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#09090b]/90 px-2.5 py-1 text-xs font-medium text-[#f4f4f5] backdrop-blur-sm">
            <Eye className="h-3.5 w-3.5 text-[#e7b86b]" />
            <span>Preview live</span>
          </div>
        )}

        {status !== 'active' && (
          <div
            className={`absolute left-2.5 top-2.5 z-10 rounded px-2 py-0.5 font-mono text-[11px] font-semibold uppercase text-white ${
              status === 'broken' ? 'bg-red-600' : 'bg-amber-600'
            }`}
          >
            {status}
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="truncate text-base font-semibold tracking-tight text-[#f4f4f5]">
                {template.name}
              </h3>
              {isRecentlyAdded && (
                <span className="shrink-0 rounded border border-[#e7b86b]/40 bg-[#e7b86b]/12 px-1.5 py-0.5 font-mono text-[11px] text-[#e7b86b]">
                  Recent
                </span>
              )}
            </div>
            <p className="mt-0.5 truncate text-xs text-[#a1a1aa]">
              {template.role || template.profession} · {template.theme || 'Editorial Theme'}
            </p>
          </div>
          <button
            type="button"
            onClick={toggleFavorite}
            aria-label={isFavorite ? 'Remove from saved' : 'Save template'}
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[#24242c] bg-[#15151a] text-[#a1a1aa] transition-colors hover:border-[#3f3f4a] hover:text-[#f4f4f5]"
          >
            <Star
              className={`h-3.5 w-3.5 ${
                isFavorite ? 'fill-[#e7b86b] text-[#e7b86b]' : 'text-[#a1a1aa]'
              }`}
            />
          </button>
        </div>

        <p className="mt-3 line-clamp-2 flex-1 text-xs leading-relaxed text-[#a1a1aa]">
          {template.description || 'Production-ready static portfolio template ready for deployment.'}
        </p>

        {missingConcepts && missingConcepts.length > 0 && (
          <div className="mt-2.5 flex items-center gap-1.5 text-[11px]">
            <span className="rounded border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[11px] text-amber-300">
              Partial · missing {missingConcepts.join(', ')}
            </span>
          </div>
        )}

        {isCommunity && (
          <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#1b1b21] pt-2.5 text-[11px] text-[#a1a1aa]">
            <span className="font-mono text-[11px] text-[#e7b86b]">Community hosted</span>
            <a
              href={contributorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="truncate font-mono text-[11px] text-[#d4d4d8] underline decoration-[#3f3f48] underline-offset-2 hover:text-white"
            >
              {contributorGithub ? `@${contributorGithub}` : contributorName}
            </a>
          </div>
        )}

        {/* Filterable Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {displayTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => onTagClick(tag)}
              className="cursor-pointer rounded border border-[#1f1f24] bg-[#16161b] px-2 py-0.5 font-mono text-[11px] text-[#a1a1aa] transition-colors hover:border-[#3f3f4a] hover:text-[#f4f4f5]"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-5 flex gap-2.5">
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 rounded-lg border border-[#24242c] bg-[#141418] py-2 text-center text-xs font-medium text-[#d4d4d8] transition-colors hover:border-[#3f3f4a] hover:text-white"
          >
            View code
          </a>
          <a
            href={targetLink}
            target="_blank"
            rel="noopener noreferrer"
            title={statusMessage || 'Open deployed site'}
            className={`inline-flex flex-1 items-center justify-center gap-1 rounded-lg py-2 text-center text-xs font-medium transition-colors ${
              isAvailable
                ? 'bg-[#f4f4f5] text-[#09090b] hover:bg-white'
                : 'border border-[#24242c] bg-[#17171c] text-[#a1a1aa]'
            }`}
          >
            <span>{isAvailable ? 'Open live' : 'Code only'}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}

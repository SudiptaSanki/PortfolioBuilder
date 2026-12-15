/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Layers, Palette, Search, Shapes, Star, X } from 'lucide-react';
import catalogStats from '@/data/catalog-stats.json';
import featuredTemplates from '@/data/featured-templates.json';
import componentsMeta from '@/data/components-meta.json';
import SiteHeader from '@/components/SiteHeader';
import FilmRollShowcase from '@/components/FilmRollShowcase';
import HeroSearchBar from '@/components/HeroSearchBar';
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

interface PreviewQueueConfig {
  maxMounted: number;
  maxHeavy3d: number;
  stepDelayMs: number;
  evictOffscreenImmediately: boolean;
  manualOnly: boolean;
}

/**
 * Adaptive Sequential Live Preview Queue (concurrency = 1)
 * Streams visible template iframes one by one as the user scrolls,
 * adapting active memory caps and off-screen eviction to hardware and network capability.
 */
class LivePreviewQueue {
  private queue: string[] = [];
  private activeLoadingId: string | null = null;
  private mountedIds: string[] = [];
  private loadedIds = new Set<string>();
  private heavy3dMap = new Map<string, boolean>();
  private visibleIds = new Set<string>();
  private listeners = new Map<string, () => void>();
  private safetyTimer: ReturnType<typeof setTimeout> | null = null;
  private pacingTimer: ReturnType<typeof setTimeout> | null = null;

  private maxMounted = 8;
  private maxHeavy3d = 3;
  private stepDelayMs = 320;
  private evictOffscreenImmediately = false;
  private manualOnly = false;
  private readonly loadTimeoutMs = 5000;

  configure(cfg: PreviewQueueConfig) {
    this.maxMounted = cfg.maxMounted;
    this.maxHeavy3d = cfg.maxHeavy3d;
    this.stepDelayMs = cfg.stepDelayMs;
    this.evictOffscreenImmediately = cfg.evictOffscreenImmediately;
    this.manualOnly = cfg.manualOnly;

    if (this.evictOffscreenImmediately) {
      for (const id of [...this.mountedIds]) {
        if (!this.visibleIds.has(id) && id !== this.activeLoadingId) {
          this.removeMounted(id);
        }
      }
    }
    this.notifyAll();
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
      mounted: this.mountedIds.includes(id) || this.activeLoadingId === id,
      loaded: this.loadedIds.has(id),
      loading: this.activeLoadingId === id,
      queued: this.queue.includes(id),
    };
  }

  setVisible(id: string, visible: boolean, is3d = false, priority = false, forceManual = false) {
    this.heavy3dMap.set(id, is3d);
    if (visible) {
      this.visibleIds.add(id);
      if (this.manualOnly && !forceManual) return;

      if (this.activeLoadingId === id || this.mountedIds.includes(id)) {
        if (this.mountedIds.includes(id)) {
          this.mountedIds = [...this.mountedIds.filter((x) => x !== id), id];
        }
        return;
      }
      if (!this.queue.includes(id)) {
        if (priority) this.queue.unshift(id);
        else this.queue.push(id);
      } else if (priority) {
        this.queue = [id, ...this.queue.filter((x) => x !== id)];
      }
      this.notify(id);
      this.pump();
    } else {
      this.visibleIds.delete(id);
      if (this.queue.includes(id)) {
        this.queue = this.queue.filter((x) => x !== id);
        this.notify(id);
      }
      if (this.evictOffscreenImmediately) {
        if (this.activeLoadingId === id) {
          if (this.safetyTimer) {
            clearTimeout(this.safetyTimer);
            this.safetyTimer = null;
          }
          this.activeLoadingId = null;
          this.removeMounted(id);
          this.pump();
        } else if (this.mountedIds.includes(id)) {
          this.removeMounted(id);
        }
      }
    }
  }

  prioritize(id: string, is3d = false, forceManual = false) {
    this.setVisible(id, true, is3d, true, forceManual);
  }

  private evictIfNeeded(incomingId: string) {
    const incomingIs3d = Boolean(this.heavy3dMap.get(incomingId));

    if (incomingIs3d) {
      let current3d = this.mountedIds.filter((x) => this.heavy3dMap.get(x));
      while (current3d.length >= this.maxHeavy3d) {
        const victim = current3d.find((x) => !this.visibleIds.has(x)) || current3d[0];
        if (!victim) break;
        this.removeMounted(victim);
        current3d = this.mountedIds.filter((x) => this.heavy3dMap.get(x));
      }
    }

    while (this.mountedIds.length >= this.maxMounted) {
      const victim = this.mountedIds.find((x) => !this.visibleIds.has(x)) || this.mountedIds[0];
      if (!victim) break;
      this.removeMounted(victim);
    }
  }

  private removeMounted(id: string) {
    this.mountedIds = this.mountedIds.filter((x) => x !== id);
    this.loadedIds.delete(id);
    this.notify(id);
  }

  private pump() {
    if (this.activeLoadingId || this.pacingTimer) return;
    while (this.queue.length > 0 && !this.visibleIds.has(this.queue[0])) {
      const skipped = this.queue.shift()!;
      this.notify(skipped);
    }
    if (this.queue.length === 0) return;

    const nextId = this.queue.shift()!;
    this.evictIfNeeded(nextId);
    this.activeLoadingId = nextId;
    if (!this.mountedIds.includes(nextId)) {
      this.mountedIds.push(nextId);
    }
    this.notify(nextId);

    this.safetyTimer = setTimeout(() => {
      this.finishCurrent(nextId, false);
    }, this.loadTimeoutMs);
  }

  markLoaded(id: string) {
    if (this.activeLoadingId === id) {
      this.finishCurrent(id, true);
    } else if (this.mountedIds.includes(id)) {
      this.loadedIds.add(id);
      this.notify(id);
    }
  }

  private finishCurrent(id: string, cleanLoad: boolean) {
    if (this.activeLoadingId !== id) return;
    if (this.safetyTimer) {
      clearTimeout(this.safetyTimer);
      this.safetyTimer = null;
    }
    this.loadedIds.add(id);
    this.activeLoadingId = null;
    this.notify(id);

    this.pacingTimer = setTimeout(
      () => {
        this.pacingTimer = null;
        this.pump();
      },
      cleanLoad ? this.stepDelayMs : 120
    );
  }

  resetAll() {
    if (this.safetyTimer) clearTimeout(this.safetyTimer);
    if (this.pacingTimer) clearTimeout(this.pacingTimer);
    this.safetyTimer = null;
    this.pacingTimer = null;
    this.queue = [];
    this.activeLoadingId = null;
    this.mountedIds = [];
    this.loadedIds.clear();
    this.visibleIds.clear();
    this.notifyAll();
  }
}

const previewQueue = new LivePreviewQueue();

export default function Home() {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState<string[]>([]);
  const [catalog, setCatalog] = useState<CatalogTemplate[]>(
    () => (getLoadedCatalog() || featuredTemplates) as CatalogTemplate[]
  );
  const [catalogStatus, setCatalogStatus] = useState<'featured' | 'loading' | 'ready' | 'error'>(
    () => (getLoadedCatalog() ? 'ready' : 'featured')
  );
  const [manualMode, setManualMode] = useState(false);

  const catalogRef = useRef<HTMLElement | null>(null);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const initialBatchSizeRef = useRef(18);

  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeRole, setActiveRole] = useState('All roles');
  const [activeStyle, setActiveStyle] = useState('all');
  const [activeStack, setActiveStack] = useState('All stacks');
  const [activeStructure, setActiveStructure] = useState('All structures');
  const [activeCollection, setActiveCollection] = useState('All collections');
  const [sortBy, setSortBy] = useState('Featured');
  const [displayCount, setDisplayCount] = useState(18);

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

  // Configure adaptive queue caps & defer full 834-template JSON until idle after hydration
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const rafCfg = requestAnimationFrame(() => {
      const vw = window.innerWidth;
      const coarse = window.matchMedia('(pointer: coarse)').matches;
      const cores = navigator.hardwareConcurrency || 4;
      const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory || 4;
      const conn = (navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }).connection;

      const isConstrainedNet = Boolean(
        conn?.saveData ||
          conn?.effectiveType === 'slow-2g' ||
          conn?.effectiveType === '2g' ||
          conn?.effectiveType === '3g'
      );
      const isLowEndDevice = vw < 768 || coarse || cores <= 4 || memory <= 4;

      if (isConstrainedNet) {
        previewQueue.configure({
          maxMounted: 1,
          maxHeavy3d: 0,
          stepDelayMs: 600,
          evictOffscreenImmediately: true,
          manualOnly: true,
        });
        initialBatchSizeRef.current = 12;
        setDisplayCount((prev) => Math.min(prev, 12));
        setManualMode(true);
      } else if (isLowEndDevice) {
        previewQueue.configure({
          maxMounted: 2,
          maxHeavy3d: 1,
          stepDelayMs: 550,
          evictOffscreenImmediately: true,
          manualOnly: false,
        });
        initialBatchSizeRef.current = 12;
        setDisplayCount((prev) => Math.min(prev, 12));
      } else {
        previewQueue.configure({
          maxMounted: 8,
          maxHeavy3d: 3,
          stepDelayMs: 320,
          evictOffscreenImmediately: false,
          manualOnly: false,
        });
        initialBatchSizeRef.current = 18;
      }
    });

    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    let idleHandle: number | undefined;
    let fallbackTimer: ReturnType<typeof setTimeout> | undefined;

    if (typeof w.requestIdleCallback === 'function') {
      idleHandle = w.requestIdleCallback(() => ensureFullCatalog(), { timeout: 1400 });
    } else {
      fallbackTimer = setTimeout(() => ensureFullCatalog(), 350);
    }

    return () => {
      cancelAnimationFrame(rafCfg);
      if (idleHandle !== undefined && typeof w.cancelIdleCallback === 'function') {
        w.cancelIdleCallback(idleHandle);
      }
      if (fallbackTimer !== undefined) {
        clearTimeout(fallbackTimer);
      }
    };
  }, [ensureFullCatalog]);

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
    previewQueue.resetAll();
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

  const handleRoleChange = useCallback(
    (value: string) => {
      ensureFullCatalog();
      setActiveRole(value);
      resetPagination();
    },
    [ensureFullCatalog, resetPagination]
  );

  const handleStyleChange = useCallback(
    (value: string) => {
      ensureFullCatalog();
      setActiveStyle(value);
      resetPagination();
    },
    [ensureFullCatalog, resetPagination]
  );

  const handleCollectionChange = useCallback(
    (value: string) => {
      ensureFullCatalog();
      setActiveCollection(value);
      resetPagination();
    },
    [ensureFullCatalog, resetPagination]
  );

  const handleStackChange = useCallback(
    (value: string) => {
      ensureFullCatalog();
      setActiveStack(value);
      resetPagination();
    },
    [ensureFullCatalog, resetPagination]
  );

  const handleStructureChange = useCallback(
    (value: string) => {
      ensureFullCatalog();
      setActiveStructure(value);
      resetPagination();
    },
    [ensureFullCatalog, resetPagination]
  );

  const handleSortChange = useCallback(
    (value: string) => {
      ensureFullCatalog();
      setSortBy(value);
      resetPagination();
    },
    [ensureFullCatalog, resetPagination]
  );

  const scrollToCatalog = useCallback(() => {
    ensureFullCatalog();
    const el = catalogRef.current;
    if (!el) return;
    if (typeof window !== 'undefined' && window.__pbLenis) {
      window.__pbLenis.scrollTo(el, { offset: -64, duration: 0.9 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [ensureFullCatalog]);

  const applySearchAndScroll = useCallback(
    (value: string) => {
      ensureFullCatalog();
      setQuery(value);
      if (value.trim()) {
        setSortBy('Best match');
      }
      resetPagination();
      const el = catalogRef.current;
      if (el) {
        if (typeof window !== 'undefined' && window.__pbLenis) {
          window.__pbLenis.scrollTo(el, { offset: -64, duration: 0.85 });
        } else {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    },
    [ensureFullCatalog, resetPagination]
  );

  // Sync ?q= URL parameter and global Cmd+K modal search dispatch
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const initialQ = params.get('q');
    if (initialQ && initialQ.trim()) {
      Promise.resolve().then(() => {
        applySearchAndScroll(initialQ.trim());
      });
    }
    const onGlobalSearch = (ev: Event) => {
      const detail = (ev as CustomEvent<string>).detail ?? '';
      applySearchAndScroll(detail);
    };
    window.addEventListener('pb:apply-search', onGlobalSearch);
    return () => window.removeEventListener('pb:apply-search', onGlobalSearch);
  }, [applySearchAndScroll]);

  const openExternalUrl = useCallback((url: string) => {
    if (typeof window === 'undefined' || !url) return;
    window.open(url, '_blank', 'noopener,noreferrer');
  }, []);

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

    // When a search query is active, preserve harsh semantic relevance by default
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

  // Clean IntersectionObserver for infinite scroll without observer leaks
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
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5]">
      <SiteHeader />

      {/* Restrained Editorial Hero */}
      <section className="mx-auto max-w-[1400px] px-5 pb-10 pt-12 sm:px-6 sm:pb-12 sm:pt-14">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-semibold tracking-[-0.035em] text-[#f4f4f5] sm:text-5xl lg:text-6xl">
            Open-source portfolio templates and live UI components.
          </h1>
          <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[#a1a1aa] sm:text-lg">
            Browse {catalogStats.templateCount} deployed portfolio sites across{' '}
            {catalogStats.industryCount} industries alongside{' '}
            {componentsMeta.totalPieces.toLocaleString('en-US')} copyable CSS and JavaScript
            components. Search by color, design aesthetic, or profession, preview live, and deploy for free.
          </p>

          {/* Prominent Smart Search Bar above the fold */}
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

          {/* Max 2 Concrete Verb + Object Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={scrollToCatalog}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#27272f] bg-[#111114] px-4 py-2 text-xs font-medium text-[#f4f4f5] transition-colors hover:border-[#3f3f4a] hover:bg-[#17171c] sm:text-sm"
            >
              <span>Browse all {catalogStats.templateCount}</span>
              <ArrowDown className="h-4 w-4 text-[#a1a1aa]" />
            </button>
            <Link
              href="/components/"
              className="inline-flex items-center gap-2 rounded-lg border border-[#27272f] bg-[#111114] px-4 py-2 text-xs font-medium text-[#f4f4f5] transition-colors hover:border-[#3f3f4a] hover:bg-[#17171c] sm:text-sm"
            >
              <span>Explore components</span>
              <ArrowUpRight className="h-4 w-4 text-[#a1a1aa]" />
            </Link>
          </div>
        </div>

        {/* Verified Live Figures Strip */}
        <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-[#1f1f24] pt-6 sm:grid-cols-4">
          <div>
            <dt className="text-xs text-[#71717a]">Deployed portfolios</dt>
            <dd className="mt-1 font-mono text-2xl font-semibold text-[#f4f4f5] tabular-nums">
              {catalogStats.templateCount}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#71717a]">Industries covered</dt>
            <dd className="mt-1 font-mono text-2xl font-semibold text-[#f4f4f5] tabular-nums">
              {catalogStats.industryCount}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#71717a]">Live UI components</dt>
            <dd className="mt-1 font-mono text-2xl font-semibold text-[#f4f4f5] tabular-nums">
              {componentsMeta.totalPieces.toLocaleString('en-US')}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#71717a]">CC0 symbols & palettes</dt>
            <dd className="mt-1 font-mono text-2xl font-semibold text-[#f4f4f5] tabular-nums">
              {componentsMeta.symbolCount + componentsMeta.paletteCount}
            </dd>
          </div>
        </dl>
      </section>

      {/* Curved 35mm Film-Roll Opening Showcase */}
      <FilmRollShowcase
        templates={featuredTemplates}
        totalCount={catalogStats.templateCount}
        onOpenCatalog={scrollToCatalog}
      />

      {/* Components Workbench Bridge */}
      <section className="mx-auto max-w-[1400px] px-5 py-14 sm:px-6">
        <div className="rounded-2xl border border-[#1f1f24] bg-[#111114] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-semibold tracking-tight text-[#f4f4f5]">
                Components workbench and studio tools
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
                Inspect {componentsMeta.totalPieces.toLocaleString('en-US')} copyable pieces across{' '}
                {componentsMeta.categoryCount} categories, test palettes in Page Lab ({componentsMeta.paletteCount}{' '}
                palettes), or open Shape Forge SVG Studio and 6 browser dev tools.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/components/"
                className="inline-flex items-center gap-2 rounded-lg bg-[#f4f4f5] px-4 py-2.5 text-sm font-medium text-[#09090b] transition-colors hover:bg-white"
              >
                <Layers className="h-4 w-4" />
                <span>Open components</span>
              </Link>
              <Link
                href="/tools/"
                className="inline-flex items-center gap-2 rounded-lg border border-[#27272f] bg-[#16161b] px-4 py-2.5 text-sm font-medium text-[#e4e4e7] transition-colors hover:border-[#3f3f4a]"
              >
                <Shapes className="h-4 w-4 text-[#a1a1aa]" />
                <span>SVG & Dev Tools</span>
              </Link>
              <a
                href="/effects-shelf/index.html#lab"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#27272f] bg-[#16161b] px-4 py-2.5 text-sm font-medium text-[#e4e4e7] transition-colors hover:border-[#3f3f4a]"
              >
                <Palette className="h-4 w-4 text-[#a1a1aa]" />
                <span>Page Lab</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Full Portfolio Template Catalog */}
      <section ref={catalogRef} id="catalog" className="mx-auto max-w-[1400px] px-5 pb-20 sm:px-6">
        <div className="flex flex-col justify-between gap-5 border-b border-[#1f1f24] pb-6 md:flex-row md:items-end">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-[#f4f4f5] sm:text-3xl">
              Portfolio catalog
            </h2>
            <p className="mt-1.5 text-sm text-[#a1a1aa]">
              {manualMode
                ? 'Low-bandwidth mode active. Tap Preview live on any card or click a card to open it.'
                : 'Visible cards stream their live deployed sites one by one as you scroll. Click any card to open it.'}
            </p>
          </div>

          {/* Highlighted Catalog Search Input */}
          <div className="relative w-full md:w-[460px]">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#e7b86b]"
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
              placeholder="Search style, color, role, or stack (e.g. y2k gaming, cream doctor)..."
              className="w-full rounded-xl border border-[#2f2f3c] bg-[#14141a] py-3 pl-10 pr-10 text-sm text-[#f4f4f5] placeholder-[#71717a] outline-none transition-colors focus:border-[#e7b86b]"
            />
            {query && (
              <button
                type="button"
                onClick={() => handleQueryChange('')}
                aria-label="Clear catalog search"
                className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-[#71717a] hover:bg-[#1f1f28] hover:text-[#f4f4f5]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mt-5 flex flex-wrap gap-1.5">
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
                  onClick={() => handleStyleChange(sf.tag)}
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
            <select
              value={activeRole}
              onFocus={ensureFullCatalog}
              onChange={(e) => handleRoleChange(e.target.value)}
              aria-label="Filter by role"
              className="max-w-[210px] cursor-pointer rounded-lg border border-[#1f1f24] bg-[#111114] px-2.5 py-1.5 text-xs text-[#d4d4d8] outline-none focus:border-[#52525b]"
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
              onChange={(e) => handleCollectionChange(e.target.value)}
              aria-label="Filter by collection"
              className="cursor-pointer rounded-lg border border-[#1f1f24] bg-[#111114] px-2.5 py-1.5 text-xs text-[#d4d4d8] outline-none focus:border-[#52525b]"
            >
              {visibleCollections.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>

            <select
              value={activeStack}
              onChange={(e) => handleStackChange(e.target.value)}
              aria-label="Filter by stack"
              className="cursor-pointer rounded-lg border border-[#1f1f24] bg-[#111114] px-2.5 py-1.5 text-xs text-[#d4d4d8] outline-none focus:border-[#52525b]"
            >
              {STACK_FILTERS.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>

            <select
              value={activeStructure}
              onChange={(e) => handleStructureChange(e.target.value)}
              aria-label="Filter by page structure"
              className="cursor-pointer rounded-lg border border-[#1f1f24] bg-[#111114] px-2.5 py-1.5 text-xs text-[#d4d4d8] outline-none focus:border-[#52525b]"
            >
              {STRUCTURE_FILTERS.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => handleSortChange(e.target.value)}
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
                      <TemplateCard
                        key={m.item.path || m.item.id || m.item.name}
                        template={m.item}
                        manualMode={manualMode}
                        missingConcepts={m.missingConcepts}
                        onOpenUrl={openExternalUrl}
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
                <TemplateCard
                  key={t.path || t.id || t.name}
                  template={t}
                  manualMode={manualMode}
                  onOpenUrl={openExternalUrl}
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

      {/* Footer */}
      <footer className="border-t border-[#1f1f24] py-10">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 px-5 text-xs text-[#71717a] sm:flex-row sm:px-6">
          <p>
            Portfolio Builder hosts {catalogStats.templateCount} open-source portfolio templates and{' '}
            {componentsMeta.totalPieces.toLocaleString('en-US')} UI components.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/components/" className="hover:text-[#f4f4f5]">
              Components
            </Link>
            <Link href="/tools/" className="hover:text-[#f4f4f5]">
              Tools
            </Link>
            <Link href="/info/" className="hover:text-[#f4f4f5]">
              Overview
            </Link>
            <Link href="/admin/" className="hover:text-[#f4f4f5]">
              Admin
            </Link>
            <a
              href="https://github.com/SudiptaSanki/PortfolioBuilder"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#f4f4f5]"
            >
              GitHub
            </a>
            <a
              href="https://github.com/SudiptaSanki/PortfolioBuilder/blob/main/CONTRIBUTING.md"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#f4f4f5]"
            >
              Contribute
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function TemplateCard({
  template,
  manualMode,
  missingConcepts,
  onOpenUrl,
  onTagClick,
  isFavorite,
  toggleFavorite,
}: {
  template: CatalogTemplate;
  manualMode: boolean;
  missingConcepts?: string[];
  onOpenUrl: (url: string) => void;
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
    return previewQueue.subscribe(cardId, () => setTick((t) => t + 1));
  }, [cardId]);

  useEffect(() => {
    if (!canStreamIframe) return;
    const el = previewRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const io = new IntersectionObserver(
      (entries) => {
        const isIn = entries[0]?.isIntersecting ?? false;
        previewQueue.setVisible(cardId, isIn, is3d);
      },
      { rootMargin: '160px 0px', threshold: 0.05 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      previewQueue.setVisible(cardId, false, is3d);
    };
  }, [cardId, is3d, canStreamIframe]);

  useEffect(() => {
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
  }, []);

  const qState = previewQueue.getState(cardId);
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
  const isActivelyLoading = qState.loading && !qState.loaded;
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
    return [...priority, ...rest].slice(0, 5);
  }, [tags]);

  return (
    <article
      onMouseEnter={() => {
        setHovered(true);
        if (canStreamIframe && !manualMode) previewQueue.prioritize(cardId, is3d);
      }}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onOpenUrl(targetLink)}
      role="link"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenUrl(targetLink);
        }
      }}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-[#1f1f24] bg-[#111114] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#34343f] hover:shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
    >
      {/* Subtle Browser Chrome */}
      <div className="flex items-center justify-between gap-2 border-b border-[#1f1f24] bg-[#0d0d10] px-3 py-2">
        <div className="flex min-w-0 flex-1 items-center gap-1.5">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#3f3f48]" />
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#3f3f48]" />
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#3f3f48]" />
          <span className="ml-1.5 truncate font-mono text-[10px] text-[#71717a]">
            {displayUrlPath}
          </span>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded border border-[#24242c] bg-[#141418] px-2 py-0.5 font-mono text-[10px] text-[#d4d4d8]">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: dotColor }}
            aria-hidden="true"
          />
          {template.stack}
        </span>
      </div>

      {/* Live 16:9 Scaled Viewport */}
      <div
        ref={previewRef}
        className={`relative aspect-[16/9] w-full overflow-hidden border-b border-[#1f1f24] ${
          isActivelyLoading ? (isLight ? 'pb-shimmer pb-shimmer-light' : 'pb-shimmer') : ''
        }`}
        style={{ background: palette.bg, color: palette.fg }}
      >
        {/* Instant Architectural Skeleton Underlay */}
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
              className="block font-mono text-[10px] font-medium"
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

          <div className="flex items-center justify-between font-mono text-[10px]">
            <span style={{ color: mutedFg }}>
              {!isAvailable
                ? 'Source code only'
                : !embeddable
                  ? 'External live site · click to open'
                  : isActivelyLoading
                    ? 'Loading live preview...'
                    : qState.queued
                      ? 'Queued...'
                      : manualMode
                        ? 'Data saver mode'
                        : 'Scroll to preview live'}
            </span>
            {manualMode && canStreamIframe && !qState.mounted && !qState.queued ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  previewQueue.prioritize(cardId, is3d, true);
                }}
                className="cursor-pointer rounded px-1.5 py-0.5 font-mono text-[10px] font-medium underline underline-offset-2"
                style={{ color: palette.accent }}
              >
                Preview live
              </button>
            ) : (
              <span style={{ color: palette.accent }}>
                {!embeddable && isAvailable ? 'External ↗' : '1280×720'}
              </span>
            )}
          </div>
        </div>

        {/* Sequential 1-by-1 Live Rendered Site */}
        {qState.mounted && canStreamIframe && (
          <iframe
            src={previewUrl}
            title={template.name}
            onLoad={() => previewQueue.markLoaded(cardId)}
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

        {/* Quiet Hover Indicator */}
        {hovered && isAvailable && (
          <div className="pointer-events-none absolute bottom-2.5 right-2.5 z-10 inline-flex items-center gap-1 rounded-md border border-white/15 bg-[#09090b]/85 px-2.5 py-1 text-[11px] font-medium text-[#f4f4f5] backdrop-blur-sm">
            <span>Open live site</span>
            <ArrowUpRight className="h-3 w-3" />
          </div>
        )}

        {status !== 'active' && (
          <div
            className={`absolute left-2.5 top-2.5 z-10 rounded px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-white ${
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
                <span className="shrink-0 rounded border border-[#e7b86b]/40 bg-[#e7b86b]/12 px-1.5 py-0.5 font-mono text-[10px] text-[#e7b86b]">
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
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite();
            }}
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
            <span className="rounded border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] text-amber-300">
              Partial · missing {missingConcepts.join(', ')}
            </span>
          </div>
        )}

        {isCommunity && (
          <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#1b1b21] pt-2.5 text-[11px] text-[#a1a1aa]">
            <span className="font-mono text-[10px] text-[#e7b86b]">Community hosted</span>
            <a
              href={contributorUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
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
              onClick={(e) => {
                e.stopPropagation();
                onTagClick(tag);
              }}
              className="cursor-pointer rounded border border-[#1f1f24] bg-[#16161b] px-2 py-0.5 font-mono text-[10.5px] text-[#a1a1aa] transition-colors hover:border-[#3f3f4a] hover:text-[#f4f4f5]"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-5 flex gap-2.5">
          <a
            href={githubUrl}
            onClick={(e) => e.stopPropagation()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 rounded-lg border border-[#24242c] bg-[#141418] py-2 text-center text-xs font-medium text-[#d4d4d8] transition-colors hover:border-[#3f3f4a] hover:text-white"
          >
            View code
          </a>
          <a
            href={targetLink}
            onClick={(e) => e.stopPropagation()}
            target="_blank"
            rel="noopener noreferrer"
            title={statusMessage || 'Open deployed site'}
            className={`flex-1 rounded-lg py-2 text-center text-xs font-medium transition-colors ${
              isAvailable
                ? 'bg-[#f4f4f5] text-[#09090b] hover:bg-white'
                : 'border border-[#24242c] bg-[#17171c] text-[#a1a1aa]'
            }`}
          >
            {isAvailable ? 'Live preview' : 'Code only'}
          </a>
        </div>
      </div>
    </article>
  );
}

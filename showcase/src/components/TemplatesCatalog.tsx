/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Eye, Hammer, Search, SlidersHorizontal, Star, X } from 'lucide-react';
import catalogStats from '@/data/catalog-stats.json';
import featuredTemplates from '@/data/featured-templates.json';
import HeroSearchBar from '@/components/HeroSearchBar';
import NewReleaseBadge from '@/components/NewReleaseBadge';
import TemplatePreviewModal from '@/components/TemplatePreviewModal';
import { computeNewBadgeSelection } from '@/lib/newBadgePolicy';
import { useAuth } from '@/context/AuthContext';
import { getFirebaseDb } from '@/lib/firebase';
import { resolvePreviewThumbUrl, resolveTemplateUrl } from '@/lib/urlResolver';
import { getLuminance, getSafeAccentColor } from '@/lib/colorContrast';
import {
  detectDevicePreviewProfile,
  SSR_DEFAULT_PREVIEW_PROFILE,
  type DevicePreviewProfile,
} from '@/lib/deviceCapability';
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
import {
  sanitizeFavoriteKey,
  sanitizeFavoriteNames,
  sanitizeQueryParam,
} from '@/lib/studioSanitize';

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

const STACK_FILTERS = ['All stacks', 'HTML/CSS/JS', 'React', 'Next.js', 'Vue', 'Svelte'];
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
  preview?: string;
  previewKind?: string;
}

interface PoolConfig {
  enabled: boolean;
  maxCached: number;
  maxHeavy3d: number;
  maxConcurrent: number;
  stepDelayMs: number;
  allow3dAuto: boolean;
}

/**
 * Adaptive Non-Thrashing Preview Pool
 * Hard invariant: NEVER evicts an active visible card, preventing infinite reload loops.
 * Adapts concurrency, cache cap, and 3D limits to browser/device capability.
 */
class StablePreviewPool {
  private queue: string[] = [];
  private loadingIds = new Set<string>();
  private mountedIds: string[] = [];
  private loadedIds = new Set<string>();
  private deferred3dIds = new Set<string>();
  private heavy3dMap = new Map<string, boolean>();
  private elementTopMap = new Map<string, number>();
  private visibleIds = new Set<string>();
  private timedOutIds = new Set<string>();
  private listeners = new Map<string, () => void>();
  private safetyTimers = new Map<string, ReturnType<typeof setTimeout>>();

  private enabled = true;
  private maxCached = 15;
  private maxHeavy3d = 2;
  private maxConcurrent = 2;
  private stepDelayMs = 130;
  private allow3dAuto = true;
  private isScrolling = false;
  private isHidden = false;
  private isModalOpen = false;
  private readonly loadTimeoutMs = 5000;

  configure(cfg: PoolConfig) {
    this.enabled = cfg.enabled;
    this.maxCached = cfg.maxCached;
    this.maxHeavy3d = cfg.maxHeavy3d;
    this.maxConcurrent = cfg.maxConcurrent;
    this.stepDelayMs = cfg.stepDelayMs;
    this.allow3dAuto = cfg.allow3dAuto;

    if (!this.enabled) {
      this.clearAllTimers();
      this.queue = [];
      this.loadingIds.clear();
      this.mountedIds = [];
      this.loadedIds.clear();
      this.timedOutIds.clear();
      this.deferred3dIds.clear();
    } else {
      for (const id of Array.from(this.visibleIds)) {
        const is3d = Boolean(this.heavy3dMap.get(id));
        if (is3d && !this.allow3dAuto) {
          this.deferred3dIds.add(id);
          continue;
        }
        this.deferred3dIds.delete(id);
        if (!this.mountedIds.includes(id) && !this.queue.includes(id)) {
          this.queue.push(id);
        }
      }
      this.pump();
    }
    this.notifyAll();
  }

  setScrolling(scrolling: boolean) {
    if (this.isScrolling === scrolling) return;
    this.isScrolling = scrolling;
    if (!scrolling) {
      this.pump();
    }
  }

  setDocumentHidden(hidden: boolean) {
    if (this.isHidden === hidden) return;
    this.isHidden = hidden;
    if (!hidden) {
      this.pump();
    }
  }

  setModalOpen(open: boolean) {
    if (this.isModalOpen === open) return;
    this.isModalOpen = open;
    if (!open) {
      this.pump();
    }
  }

  forceLoad(id: string) {
    if (!this.enabled) return;
    this.visibleIds.add(id);
    this.deferred3dIds.delete(id);
    this.timedOutIds.delete(id);
    if (this.mountedIds.includes(id) || this.loadingIds.has(id)) {
      this.notify(id);
      return;
    }
    this.queue = [id, ...this.queue.filter((x) => x !== id)];
    this.notify(id);
    this.pump(true);
  }

  private clearTimer(id: string) {
    const timer = this.safetyTimers.get(id);
    if (timer) {
      clearTimeout(timer);
      this.safetyTimers.delete(id);
    }
  }

  private clearAllTimers() {
    for (const timer of this.safetyTimers.values()) {
      clearTimeout(timer);
    }
    this.safetyTimers.clear();
  }

  private cleanupCard(id: string) {
    this.visibleIds.delete(id);
    this.deferred3dIds.delete(id);
    this.queue = this.queue.filter((x) => x !== id);
    const wasLoading = this.loadingIds.delete(id);
    this.clearTimer(id);
    this.mountedIds = this.mountedIds.filter((x) => x !== id);
    this.loadedIds.delete(id);
    this.timedOutIds.delete(id);
    if (wasLoading) {
      setTimeout(() => this.pump(), this.stepDelayMs);
    }
  }

  subscribe(id: string, fn: () => void): () => void {
    this.listeners.set(id, fn);
    return () => {
      this.listeners.delete(id);
      this.cleanupCard(id);
    };
  }

  private notify(id: string) {
    const fn = this.listeners.get(id);
    if (fn) fn();
  }

  private notifyAll() {
    this.listeners.forEach((fn) => fn());
  }

  getState(id: string): {
    mounted: boolean;
    loaded: boolean;
    loading: boolean;
    queued: boolean;
    deferred3d: boolean;
    timedOut: boolean;
  } {
    return {
      mounted: this.mountedIds.includes(id) || this.loadingIds.has(id),
      loaded: this.loadedIds.has(id),
      loading: this.loadingIds.has(id),
      queued: this.queue.includes(id),
      deferred3d: this.deferred3dIds.has(id),
      timedOut: this.timedOutIds.has(id),
    };
  }

  setVisible(id: string, visible: boolean, is3d = false, top = 0) {
    this.heavy3dMap.set(id, is3d);
    if (visible) {
      this.elementTopMap.set(id, top);
      this.visibleIds.add(id);
      if (!this.enabled) return;

      if (this.mountedIds.includes(id)) {
        // Refresh LRU position without unmounting
        this.mountedIds = [...this.mountedIds.filter((x) => x !== id), id];
        return;
      }
      if (is3d && !this.allow3dAuto) {
        this.deferred3dIds.add(id);
        this.notify(id);
        return;
      }
      this.deferred3dIds.delete(id);
      if (!this.loadingIds.has(id) && !this.queue.includes(id)) {
        this.queue.push(id);
      }
      this.notify(id);
      this.pump();
    } else {
      this.visibleIds.delete(id);
      this.deferred3dIds.delete(id);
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
    this.clearTimer(id);
    this.loadingIds.delete(id);
    this.mountedIds = this.mountedIds.filter((x) => x !== id);
    this.loadedIds.delete(id);
    this.timedOutIds.delete(id);
    this.notify(id);
  }

  private promoteDeferred3dIfHeadroom() {
    if (!this.allow3dAuto || this.deferred3dIds.size === 0) return;
    const current3dCount = this.mountedIds.filter((x) => this.heavy3dMap.get(x)).length;
    if (current3dCount >= this.maxHeavy3d) return;
    for (const id of Array.from(this.deferred3dIds)) {
      if (!this.visibleIds.has(id)) {
        this.deferred3dIds.delete(id);
        continue;
      }
      if (this.mountedIds.includes(id) || this.loadingIds.has(id)) {
        this.deferred3dIds.delete(id);
        continue;
      }
      this.deferred3dIds.delete(id);
      if (!this.queue.includes(id)) {
        this.queue.push(id);
      }
      this.notify(id);
    }
  }

  private pump(forceBypass3dCap = false) {
    if (!this.enabled || this.isScrolling || this.isHidden || this.isModalOpen) return;

    this.promoteDeferred3dIfHeadroom();

    if (this.queue.length > 1) {
      this.queue.sort((a, b) => (this.elementTopMap.get(a) ?? 0) - (this.elementTopMap.get(b) ?? 0));
    }

    while (this.loadingIds.size < this.maxConcurrent && this.queue.length > 0) {
      const nextId = this.queue.shift()!;
      if (!this.visibleIds.has(nextId)) {
        this.notify(nextId);
        continue;
      }

      const incomingIs3d = Boolean(this.heavy3dMap.get(nextId));
      this.evictOffscreenIfOverCap(incomingIs3d);

      if (incomingIs3d && !forceBypass3dCap) {
        const current3dCount = this.mountedIds.filter((x) => this.heavy3dMap.get(x)).length;
        if (current3dCount >= this.maxHeavy3d) {
          this.deferred3dIds.add(nextId);
          this.notify(nextId);
          continue;
        }
      }

      this.deferred3dIds.delete(nextId);
      this.timedOutIds.delete(nextId);
      this.loadingIds.add(nextId);
      if (!this.mountedIds.includes(nextId)) {
        this.mountedIds.push(nextId);
      }
      this.notify(nextId);

      const timer = setTimeout(() => {
        this.finishCurrent(nextId, true);
      }, this.loadTimeoutMs);
      this.safetyTimers.set(nextId, timer);
    }
  }

  markLoaded(id: string) {
    this.timedOutIds.delete(id);
    if (this.loadingIds.has(id)) {
      this.finishCurrent(id, false);
    } else if (this.mountedIds.includes(id)) {
      this.loadedIds.add(id);
      this.notify(id);
    }
  }

  private finishCurrent(id: string, timedOut = false) {
    this.clearTimer(id);
    this.loadingIds.delete(id);
    if (timedOut) {
      // Release queue slot without fading a potentially blank stalled iframe in
      this.timedOutIds.add(id);
    } else {
      this.timedOutIds.delete(id);
      this.loadedIds.add(id);
    }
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
  const [liveMode, setLiveMode] = useState<'auto' | 'paused'>('paused');
  const [deviceProfile, setDeviceProfile] = useState<DevicePreviewProfile>(
    SSR_DEFAULT_PREVIEW_PROFILE
  );
  const liveGridEnabled = liveMode === 'auto';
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
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [industrySearch, setIndustrySearch] = useState('');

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

  // Detect device capability & network state on mount + resize/connection change
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const applyProfile = () => {
      const profile = detectDevicePreviewProfile();
      setDeviceProfile(profile);
      initialBatchSizeRef.current = profile.initialBatchSize;
      setDisplayCount((prev) => (prev === 24 ? profile.initialBatchSize : prev));
    };

    const raf = requestAnimationFrame(applyProfile);
    let resizeTimer: ReturnType<typeof setTimeout> | null = null;
    const onResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(applyProfile, 250);
    };
    window.addEventListener('resize', onResize, { passive: true });

    const navConn = (
      navigator as Navigator & {
        connection?: { addEventListener?: (ev: string, fn: () => void) => void; removeEventListener?: (ev: string, fn: () => void) => void };
      }
    ).connection;
    navConn?.addEventListener?.('change', applyProfile);

    return () => {
      cancelAnimationFrame(raf);
      if (resizeTimer) clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
      navConn?.removeEventListener?.('change', applyProfile);
    };
  }, []);

  // Pause mounting new iframes briefly during rapid scroll flinging or background tabs
  useEffect(() => {
    if (typeof window === 'undefined') return;
    let scrollTimer: ReturnType<typeof setTimeout> | null = null;
    const onScroll = () => {
      previewPool.setScrolling(true);
      if (scrollTimer) clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => previewPool.setScrolling(false), 120);
    };
    const onVisibility = () => {
      previewPool.setDocumentHidden(document.hidden);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      if (scrollTimer) clearTimeout(scrollTimer);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  // Configure StablePreviewPool adaptively from device capability & user toggle
  useEffect(() => {
    previewPool.configure({
      enabled: liveGridEnabled,
      maxCached: deviceProfile.maxCached,
      maxHeavy3d: deviceProfile.maxHeavy3d,
      maxConcurrent: deviceProfile.maxConcurrent,
      stepDelayMs: deviceProfile.stepDelayMs,
      allow3dAuto: deviceProfile.allow3dAuto,
    });
  }, [liveGridEnabled, deviceProfile]);

  // Pause background grid streaming while the preview modal is open
  useEffect(() => {
    previewPool.setModalOpen(Boolean(previewModalTemplate));
    return () => previewPool.setModalOpen(false);
  }, [previewModalTemplate]);

  useEffect(() => {
    let cancelled = false;
    const local = localStorage.getItem('foliohub_favorites');
    let localFavs: string[] = [];
    if (local) {
      try {
        localFavs = sanitizeFavoriteNames(JSON.parse(local));
      } catch {
        localFavs = [];
      }
    }

    if (user) {
      Promise.all([getFirebaseDb(), import('firebase/firestore')]).then(
        ([db, { collection, getDocs, doc, setDoc }]) => {
          getDocs(collection(db, 'users', user.uid, 'favorites')).then((snap) => {
            if (cancelled) return;
            const firestoreFavs = sanitizeFavoriteNames(snap.docs.map((d) => d.id));
            const merged = sanitizeFavoriteNames([...localFavs, ...firestoreFavs]);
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
      const safeName = sanitizeFavoriteKey(templateName);
      if (!safeName) return;
      const safePath = String(templatePath || '').slice(0, 240);
      setFavorites((prev) => {
        const isFav = prev.includes(safeName);
        const newFavs = sanitizeFavoriteNames(
          isFav ? prev.filter((f) => f !== safeName) : [...prev, safeName]
        );
        localStorage.setItem('foliohub_favorites', JSON.stringify(newFavs));

        if (user) {
          Promise.all([getFirebaseDb(), import('firebase/firestore')]).then(
            ([db, { doc, setDoc, deleteDoc }]) => {
              const docRef = doc(db, 'users', user.uid, 'favorites', safeName);
              if (isFav) {
                deleteDoc(docRef);
              } else {
                setDoc(docRef, {
                  name: safeName,
                  path: safePath,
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
    const initialQ = sanitizeQueryParam(params.get('q'));
    const initialCat = sanitizeQueryParam(params.get('category'));
    const initialCol = sanitizeQueryParam(params.get('collection'));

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

  const orderedIndustries = useMemo(() => {
    const q = industrySearch.trim().toLowerCase();
    return [...(catalogStats.categoriesMeta || [])]
      .sort((a, b) => a.label.localeCompare(b.label))
      .filter((c) => !q || c.label.toLowerCase().includes(q) || c.id.toLowerCase().includes(q));
  }, [industrySearch]);

  useEffect(() => {
    if (!filterDrawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFilterDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [filterDrawerOpen]);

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
        // Keep initial page light by placing non-3D items ahead of WebGL scenes within the same tier
        const a3d = (a.tags || []).includes('3d-webgl') ? 1 : 0;
        const b3d = (b.tags || []).includes('3d-webgl') ? 1 : 0;
        if (a3d !== b3d) return a3d - b3d;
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
    const facetPassed = searchResult.partialMatches.filter((m) => passesFacets(m.item));
    return facetPassed.length > 0 ? facetPassed : searchResult.partialMatches;
  }, [searchResult, passesFacets]);

  const fallbackDisplayMatches = useMemo<SearchMatch<CatalogTemplate>[]>(() => {
    if (!query.trim()) return [];
    if (searchResult.strictMatches.length > 0) {
      return searchResult.strictMatches.slice(0, 12);
    }
    if (searchResult.partialMatches.length > 0) {
      return searchResult.partialMatches.slice(0, 12);
    }
    return searchResult.fallbackMatches.slice(0, 12);
  }, [query, searchResult]);

  const { badgedIds: newTemplateBadgeIds } = useMemo(
    () => computeNewBadgeSelection(catalog, { entityType: 'template' }),
    [catalog]
  );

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

  const activeFacetCount =
    (activeCategory !== 'All' && activeCategory !== 'saved' ? 1 : 0) +
    (activeRole !== 'All roles' ? 1 : 0) +
    (activeStyle !== 'all' ? 1 : 0) +
    (activeCollection !== 'All collections' ? 1 : 0) +
    (activeStack !== 'All stacks' ? 1 : 0) +
    (activeStructure !== 'All structures' ? 1 : 0);

  const hasActiveFilters =
    Boolean(query) ||
    activeCategory !== 'All' ||
    activeRole !== 'All roles' ||
    activeStyle !== 'all' ||
    activeCollection !== 'All collections' ||
    activeStack !== 'All stacks' ||
    activeStructure !== 'All structures';

  const displayedTotalCount = hasActiveFilters ? filtered.length : catalogStats.templateCount;

  const activeChips: Array<{
    id: 'category' | 'style' | 'role' | 'stack' | 'collection' | 'structure';
    label: string;
  }> = [];
  if (activeCategory !== 'All') {
    activeChips.push({
      id: 'category',
      label: `Industry: ${CATEGORY_LABELS[activeCategory] || activeCategory}`,
    });
  }
  if (activeStyle !== 'all') {
    const st = STYLE_FILTERS.find((s) => s.tag === activeStyle);
    activeChips.push({
      id: 'style',
      label: `Style: ${st?.label || activeStyle}`,
    });
  }
  if (activeRole !== 'All roles') {
    activeChips.push({
      id: 'role',
      label: `Role: ${activeRole}`,
    });
  }
  if (activeStack !== 'All stacks') {
    activeChips.push({
      id: 'stack',
      label: `Stack: ${activeStack}`,
    });
  }
  if (activeCollection !== 'All collections') {
    activeChips.push({
      id: 'collection',
      label: `Collection: ${activeCollection}`,
    });
  }
  if (activeStructure !== 'All structures') {
    activeChips.push({
      id: 'structure',
      label: `Structure: ${activeStructure}`,
    });
  }

  const removeFilterChip = useCallback(
    (id: 'category' | 'style' | 'role' | 'stack' | 'collection' | 'structure') => {
      if (id === 'category') {
        handleCategoryChange('All');
        return;
      }
      if (id === 'style') setActiveStyle('all');
      else if (id === 'role') setActiveRole('All roles');
      else if (id === 'stack') setActiveStack('All stacks');
      else if (id === 'collection') setActiveCollection('All collections');
      else if (id === 'structure') setActiveStructure('All structures');
      resetPagination();
    },
    [handleCategoryChange, resetPagination]
  );

  const isQuickAll =
    activeCategory === 'All' &&
    activeStyle === 'all' &&
    activeCollection === 'All collections';
  const isQuickFlagship =
    activeCategory === 'All' &&
    activeStyle === 'all' &&
    activeCollection === 'Flagship & New Wave';
  const isQuick3d = activeCategory === 'All' && activeStyle === '3d-webgl';
  const isQuickSaved = activeCategory === 'saved';

  return (
    <div className="mx-auto max-w-[1400px] px-5 pb-20 pt-8 sm:px-6">
      {/* Compact Catalog Header */}
      <div className="flex flex-col justify-between gap-4 pb-6 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-baseline gap-3">
            <h1 className="text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-4xl">
              Templates
            </h1>
            <span className="font-mono text-sm tabular-nums text-[#71717a]">
              {catalogStats.templateCount}
            </span>
          </div>
          <p className="mt-1.5 text-sm text-[#a1a1aa]">
            Instant previews across {catalogStats.industryCount} industries. Click any card to
            inspect live or toggle Live grid.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setLiveMode((m) => (m === 'auto' ? 'paused' : 'auto'))}
          aria-pressed={liveGridEnabled}
          title={deviceProfile.summary}
          className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors duration-200 ${
            liveGridEnabled
              ? 'border-white/[0.14] bg-[#141418] text-[#f4f4f5] hover:border-white/25'
              : 'border-white/[0.08] bg-[#111114] text-[#a1a1aa] hover:border-white/20 hover:text-[#f4f4f5]'
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${
              liveGridEnabled ? 'bg-emerald-400' : 'bg-[#52525b]'
            }`}
            aria-hidden="true"
          />
          <span>
            Live grid: {liveGridEnabled ? `On (${deviceProfile.label})` : 'Off (Instant)'}
          </span>
        </button>
      </div>

      {/* Unified Single-Row Marketplace Control Bar */}
      <section ref={catalogRef} id="catalog">
        <div className="flex flex-col gap-3 border-y border-white/[0.08] py-3.5 lg:flex-row lg:items-center lg:justify-between">
          {/* Glitch-Free Compact Search Input */}
          <div className="w-full lg:max-w-md xl:max-w-lg">
            <HeroSearchBar
              compact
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

          {/* Right: Clean Quick Views + Filters Drawer Button + Sort */}
          <div className="flex flex-wrap items-center gap-2">
            <div
              className="inline-flex items-center rounded-lg border border-white/[0.08] bg-[#111114] p-0.5 text-xs"
              role="group"
              aria-label="Quick views"
            >
              <button
                type="button"
                onClick={() => {
                  ensureFullCatalog();
                  setActiveCategory('All');
                  setActiveStyle('all');
                  setActiveCollection('All collections');
                  resetPagination();
                }}
                className={`cursor-pointer rounded-md px-2.5 py-1.5 font-medium transition-colors ${
                  isQuickAll ? 'bg-[#f4f4f5] text-[#09090b]' : 'text-[#a1a1aa] hover:text-[#f4f4f5]'
                }`}
              >
                All
              </button>
              <button
                type="button"
                onClick={() => {
                  ensureFullCatalog();
                  setActiveCategory('All');
                  setActiveStyle('all');
                  setActiveCollection('Flagship & New Wave');
                  resetPagination();
                }}
                className={`cursor-pointer rounded-md px-2.5 py-1.5 font-medium transition-colors ${
                  isQuickFlagship
                    ? 'bg-[#f4f4f5] text-[#09090b]'
                    : 'text-[#a1a1aa] hover:text-[#f4f4f5]'
                }`}
              >
                Flagship
              </button>
              <button
                type="button"
                onClick={() => {
                  ensureFullCatalog();
                  setActiveCategory('All');
                  setActiveCollection('All collections');
                  setActiveStyle('3d-webgl');
                  resetPagination();
                }}
                className={`cursor-pointer rounded-md px-2.5 py-1.5 font-medium transition-colors ${
                  isQuick3d ? 'bg-[#f4f4f5] text-[#09090b]' : 'text-[#a1a1aa] hover:text-[#f4f4f5]'
                }`}
              >
                3D & WebGL
              </button>
              <button
                type="button"
                onClick={() => handleCategoryChange(isQuickSaved ? 'All' : 'saved')}
                className={`inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1.5 font-medium transition-colors ${
                  isQuickSaved
                    ? 'bg-[#f4f4f5] text-[#09090b]'
                    : 'text-[#a1a1aa] hover:text-[#f4f4f5]'
                }`}
              >
                <Star className={`h-3 w-3 ${isQuickSaved ? 'fill-[#09090b]' : ''}`} />
                <span>Saved</span>
                {favorites.length > 0 && (
                  <span className="font-mono text-[11px] tabular-nums opacity-75">
                    {favorites.length}
                  </span>
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                ensureFullCatalog();
                setFilterDrawerOpen(true);
              }}
              aria-expanded={filterDrawerOpen}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors duration-200 ${
                activeFacetCount > 0
                  ? 'border-[#e7b86b]/60 bg-[#e7b86b]/10 text-[#f4f4f5]'
                  : 'border-white/[0.12] bg-[#141418] text-[#e4e4e7] hover:border-white/25 hover:text-white'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#e7b86b]" />
              <span>Filters</span>
              {activeFacetCount > 0 && (
                <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#e7b86b] px-1 font-mono text-[10px] font-semibold text-[#09090b] tabular-nums">
                  {activeFacetCount}
                </span>
              )}
            </button>

            <select
              value={sortBy}
              onChange={(e) => {
                ensureFullCatalog();
                setSortBy(e.target.value);
                resetPagination();
              }}
              aria-label="Sort templates"
              className="cursor-pointer rounded-lg border border-white/[0.1] bg-[#111114] px-3 py-2 text-xs text-[#f4f4f5] outline-none hover:border-white/20 focus:border-white/30"
            >
              {SORT_OPTIONS.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Active Filter Chips (only shown when user has narrowed filters) */}
        {activeChips.length > 0 && (
          <div className="mt-3.5 flex flex-wrap items-center gap-2">
            {activeChips.map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={() => removeFilterChip(chip.id)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-white/[0.12] bg-[#141418] px-2.5 py-1 text-xs text-[#e4e4e7] transition-colors hover:border-white/25 hover:text-white"
              >
                <span>{chip.label}</span>
                <X className="h-3 w-3 text-[#71717a]" />
              </button>
            ))}
            <button
              type="button"
              onClick={resetAllFilters}
              className="cursor-pointer px-1 text-xs text-[#a1a1aa] underline decoration-white/20 underline-offset-4 hover:text-[#f4f4f5]"
            >
              Clear all
            </button>
          </div>
        )}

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
            {hasActiveFilters && activeChips.length === 0 && (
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
                        isNewRelease={newTemplateBadgeIds.has(m.item.id)}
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
          ) : query.trim().length > 0 && activeCategory !== 'saved' ? (
            <div>
              <div className="rounded-xl border border-[#2a2a36] bg-[#111116] px-6 py-6">
                <p className="text-sm font-medium text-[#f4f4f5]">
                  No exact match for &ldquo;{query.trim()}&rdquo; under the current filters. Showing
                  closest recommended templates below.
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {searchResult.suggestedQueries.map((sq) => (
                    <button
                      key={sq}
                      type="button"
                      onClick={() => handleQueryChange(sq)}
                      className="cursor-pointer rounded-lg border border-[#32323e] bg-[#16161d] px-3 py-1.5 font-mono text-xs text-[#f4f4f5] hover:border-[#e7b86b]"
                    >
                      Try &ldquo;{sq}&rdquo;
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="cursor-pointer rounded-lg border border-[#24242c] px-3 py-1.5 text-xs text-[#a1a1aa] hover:text-[#f4f4f5]"
                  >
                    Reset search and filters
                  </button>
                </div>
              </div>

              {fallbackDisplayMatches.length > 0 && (
                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {fallbackDisplayMatches.map((m) => (
                    <CatalogTemplateCard
                      key={m.item.id || m.item.path || m.item.name}
                      template={m.item}
                      liveGridEnabled={liveGridEnabled}
                      isNewRelease={newTemplateBadgeIds.has(m.item.id)}
                      onPreview={() => setPreviewModalTemplate(m.item)}
                      onTagClick={(tag) => handleQueryChange(tag)}
                      isFavorite={favorites.includes(m.item.name)}
                      toggleFavorite={() => toggleFavorite(m.item.name, m.item.path || '')}
                    />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-xl border border-[#1f1f24] bg-[#111114] py-20 text-center">
              <p className="text-sm text-[#a1a1aa]">
                {activeCategory === 'saved'
                  ? 'You have not saved any templates yet. Click the star on any card to bookmark it.'
                  : 'No templates match the active filters.'}
              </p>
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
                  isNewRelease={newTemplateBadgeIds.has(t.id)}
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

      {/* Structured Slide-Over Filter Drawer */}
      {filterDrawerOpen && (
        <div
          className="fixed inset-0 z-[105] flex justify-end bg-black/70 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Filter templates"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setFilterDrawerOpen(false);
          }}
        >
          <div className="flex h-full w-full max-w-[400px] flex-col border-l border-white/[0.1] bg-[#0d0d10] shadow-2xl">
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
              <div>
                <h2 className="text-base font-semibold text-[#f4f4f5]">Filter templates</h2>
                <p className="mt-0.5 text-xs text-[#71717a]">
                  Narrow across {catalogStats.industryCount} industries, roles, styles, and stacks.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFilterDrawerOpen(false)}
                aria-label="Close filters"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/[0.1] bg-[#141418] text-[#d4d4d8] hover:border-white/25 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Filter Sections */}
            <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5">
              {/* 1. Industry (A-Z with counts) */}
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="drawer-industry-search"
                    className="text-xs font-semibold text-[#f4f4f5]"
                  >
                    Industry ({catalogStats.industryCount})
                  </label>
                  {activeCategory !== 'All' && (
                    <button
                      type="button"
                      onClick={() => handleCategoryChange('All')}
                      className="cursor-pointer text-xs text-[#e7b86b] hover:underline"
                    >
                      Reset
                    </button>
                  )}
                </div>

                <div className="relative mt-2.5">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#71717a]"
                    aria-hidden="true"
                  />
                  <input
                    id="drawer-industry-search"
                    type="text"
                    data-composite-input="true"
                    value={industrySearch}
                    onChange={(e) => setIndustrySearch(e.target.value)}
                    placeholder="Find an industry..."
                    className="w-full rounded-lg border border-white/[0.1] bg-[#141418] py-2 pl-8 pr-3 text-xs text-[#f4f4f5] placeholder-[#71717a] outline-none focus:border-white/30"
                  />
                </div>

                <div className="mt-2.5 max-h-56 space-y-1 overflow-y-auto pr-1">
                  {!industrySearch.trim() && (
                    <button
                      type="button"
                      onClick={() => handleCategoryChange('All')}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition-colors ${
                        activeCategory === 'All'
                          ? 'bg-[#f4f4f5] font-medium text-[#09090b]'
                          : 'text-[#d4d4d8] hover:bg-white/[0.05]'
                      }`}
                    >
                      <span>All industries</span>
                      <span className="font-mono text-[11px] tabular-nums opacity-75">
                        {catalogStats.templateCount}
                      </span>
                    </button>
                  )}
                  {orderedIndustries.map((ind) => {
                    const selected = activeCategory === ind.id;
                    return (
                      <button
                        key={ind.id}
                        type="button"
                        onClick={() => handleCategoryChange(ind.id)}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition-colors ${
                          selected
                            ? 'bg-[#f4f4f5] font-medium text-[#09090b]'
                            : 'text-[#d4d4d8] hover:bg-white/[0.05]'
                        }`}
                      >
                        <span className="truncate">{ind.label}</span>
                        <span className="ml-2 shrink-0 font-mono text-[11px] tabular-nums opacity-75">
                          {ind.count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Visual Style */}
              <div className="border-t border-white/[0.08] pt-5">
                <p className="text-xs font-semibold text-[#f4f4f5]">Visual style</p>
                <div className="mt-2.5 grid grid-cols-2 gap-1.5">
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
                        className={`cursor-pointer rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                          active
                            ? 'border-[#e7b86b]/70 bg-[#e7b86b]/15 font-medium text-[#f4f4f5]'
                            : 'border-white/[0.08] bg-[#141418] text-[#a1a1aa] hover:border-white/20 hover:text-[#f4f4f5]'
                        }`}
                      >
                        {sf.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Role / Profession */}
              <div className="border-t border-white/[0.08] pt-5">
                <label htmlFor="drawer-role-select" className="text-xs font-semibold text-[#f4f4f5]">
                  Role / profession
                </label>
                <select
                  id="drawer-role-select"
                  value={activeRole}
                  onFocus={ensureFullCatalog}
                  onChange={(e) => {
                    ensureFullCatalog();
                    setActiveRole(e.target.value);
                    resetPagination();
                  }}
                  className="mt-2.5 w-full cursor-pointer rounded-lg border border-white/[0.1] bg-[#141418] px-3 py-2 text-xs text-[#f4f4f5] outline-none focus:border-white/30"
                >
                  <option value="All roles">All roles ({roleOptions.length})</option>
                  {roleOptions.map(([r, count]) => (
                    <option key={r} value={r}>
                      {r} ({count})
                    </option>
                  ))}
                </select>
              </div>

              {/* 4. Tech Stack */}
              <div className="border-t border-white/[0.08] pt-5">
                <p className="text-xs font-semibold text-[#f4f4f5]">Tech stack</p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {STACK_FILTERS.map((st) => {
                    const active = activeStack === st;
                    return (
                      <button
                        key={st}
                        type="button"
                        onClick={() => {
                          ensureFullCatalog();
                          setActiveStack(st);
                          resetPagination();
                        }}
                        className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs transition-colors ${
                          active
                            ? 'border-[#f4f4f5] bg-[#f4f4f5] font-medium text-[#09090b]'
                            : 'border-white/[0.08] bg-[#141418] text-[#a1a1aa] hover:border-white/20 hover:text-[#f4f4f5]'
                        }`}
                      >
                        {st}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 5. Collection */}
              <div className="border-t border-white/[0.08] pt-5">
                <p className="text-xs font-semibold text-[#f4f4f5]">Collection</p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {visibleCollections.map((col) => {
                    const active = activeCollection === col;
                    return (
                      <button
                        key={col}
                        type="button"
                        onClick={() => {
                          ensureFullCatalog();
                          setActiveCollection(col);
                          resetPagination();
                        }}
                        className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs transition-colors ${
                          active
                            ? 'border-[#e7b86b]/70 bg-[#e7b86b]/15 font-medium text-[#f4f4f5]'
                            : 'border-white/[0.08] bg-[#141418] text-[#a1a1aa] hover:border-white/20 hover:text-[#f4f4f5]'
                        }`}
                      >
                        {col}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 6. Page Structure */}
              <div className="border-t border-white/[0.08] pt-5">
                <p className="text-xs font-semibold text-[#f4f4f5]">Page structure</p>
                <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                  {STRUCTURE_FILTERS.map((str) => {
                    const active = activeStructure === str;
                    return (
                      <button
                        key={str}
                        type="button"
                        onClick={() => {
                          ensureFullCatalog();
                          setActiveStructure(str);
                          resetPagination();
                        }}
                        className={`cursor-pointer rounded-lg border px-2.5 py-2 text-center text-xs transition-colors ${
                          active
                            ? 'border-[#f4f4f5] bg-[#f4f4f5] font-medium text-[#09090b]'
                            : 'border-white/[0.08] bg-[#141418] text-[#a1a1aa] hover:border-white/20 hover:text-[#f4f4f5]'
                        }`}
                      >
                        {str === 'All structures' ? 'All' : str}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Sticky Drawer Footer */}
            <div className="flex items-center justify-between gap-3 border-t border-white/[0.08] bg-[#09090b] px-5 py-4">
              <button
                type="button"
                onClick={resetAllFilters}
                className="cursor-pointer rounded-lg border border-white/[0.1] bg-[#141418] px-3.5 py-2 text-xs font-medium text-[#d4d4d8] hover:border-white/25 hover:text-white"
              >
                Reset all
              </button>
              <button
                type="button"
                onClick={() => setFilterDrawerOpen(false)}
                className="flex-1 cursor-pointer rounded-lg bg-[#f4f4f5] px-4 py-2 text-xs font-semibold text-[#09090b] hover:bg-white"
              >
                Show {displayedTotalCount} templates
              </button>
            </div>
          </div>
        </div>
      )}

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
  isNewRelease = false,
  missingConcepts,
  onPreview,
  onTagClick,
  isFavorite,
  toggleFavorite,
}: {
  template: CatalogTemplate;
  liveGridEnabled: boolean;
  isNewRelease?: boolean;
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
  const [imgFailed, setImgFailed] = useState(false);
  const [frameScale, setFrameScale] = useState(0.3);
  const [, setTick] = useState(0);

  const {
    previewUrl,
    displayUrlPath,
    githubUrl,
    isAvailable,
    isCommunity,
    embeddable,
    isSameOriginFallback,
    status,
    statusMessage,
    contributorGithub,
    contributorName,
    contributorUrl,
  } = resolveTemplateUrl(template);
  const targetLink = isAvailable ? previewUrl : githubUrl;
  const canStreamIframe = isAvailable && embeddable;
  const resolvedThumb = resolvePreviewThumbUrl(template);
  const showScreenshot = !imgFailed && Boolean(resolvedThumb);
  const sandboxAttr = isSameOriginFallback
    ? 'allow-scripts'
    : 'allow-scripts allow-same-origin';

  useEffect(() => {
    return previewPool.subscribe(cardId, () => setTick((t) => t + 1));
  }, [cardId]);

  useEffect(() => {
    if (!canStreamIframe || !liveGridEnabled) return;
    const el = previewRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const isIn = entry?.isIntersecting ?? false;
        const top = entry?.boundingClientRect.top ?? 0;
        previewPool.setVisible(cardId, isIn, is3d, top);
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

  const qState = previewPool.getState(cardId);
  const palette = template.palette || {
    bg: '#131318',
    fg: '#f4f4f5',
    accent: CATEGORY_DOT_COLORS[template.category] || '#e7b86b',
  };
  const isLight = getLuminance(palette.bg) > 0.45;
  const safeAccent = getSafeAccentColor(palette.bg, palette.fg, palette.accent);
  const mutedFg = isLight ? 'rgba(24,24,27,0.72)' : 'rgba(244,244,245,0.72)';
  const subtleSurface = isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.07)';
  const subtleBorder = isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)';
  const navBarTint = isLight ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.12)';
  const headline = template.headline || template.name;
  const dotColor = CATEGORY_DOT_COLORS[template.category] || '#a1a1aa';
  const isActivelyLoading = liveGridEnabled && qState.loading && !qState.loaded;

  const displayTags = useMemo(() => {
    const priority = tags.filter((t) =>
      /^(flagship|new-wave|single-page|multi-page|3d-webgl|photo-editorial|canvas-interactive|web-audio|gsap-motion|collection|festival|genre-lab)/.test(
        t
      )
    );
    const rest = tags.filter((t) => !priority.includes(t) && !['html', 'css', 'js', 'core'].includes(t));
    return [...priority, ...rest].slice(0, 3);
  }, [tags]);

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 340px' }}
      className="group flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#111114] transition-[transform,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-white/20"
    >
      {/* Subtle Browser Chrome */}
      <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] bg-[#0d0d10] px-3 py-2">
        <div className="flex min-w-0 flex-1 items-center gap-1.5">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#3f3f48]" />
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#3f3f48]" />
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#3f3f48]" />
          <span className="ml-1.5 truncate font-mono text-[11px] text-[#71717a]">
            {displayUrlPath}
          </span>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded border border-white/[0.08] bg-[#141418] px-2 py-0.5 font-mono text-[11px] text-[#d4d4d8]">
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
        className={`relative aspect-[16/9] w-full cursor-pointer overflow-hidden border-b border-white/[0.07] text-left ${
          isActivelyLoading ? (isLight ? 'pb-shimmer pb-shimmer-light' : 'pb-shimmer') : ''
        }`}
        style={{ backgroundColor: palette.bg, color: palette.fg }}
      >
        <div
          className="absolute inset-0 flex flex-col justify-between p-4"
          style={{ backgroundColor: palette.bg }}
        >
          <div>
            <div className="mb-2 flex items-center justify-between opacity-75" aria-hidden="true">
              <span className="h-1.5 w-12 rounded-full" style={{ backgroundColor: safeAccent }} />
              <div className="flex gap-1.5">
                <span className="h-1.5 w-5 rounded-full" style={{ backgroundColor: navBarTint }} />
                <span className="h-1.5 w-5 rounded-full" style={{ backgroundColor: navBarTint }} />
              </div>
            </div>
            <span
              className="block font-mono text-[11px] font-medium"
              style={{ color: safeAccent }}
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
              style={{ backgroundColor: subtleSurface, border: `1px solid ${subtleBorder}` }}
            />
            <div
              className="h-9 flex-1 rounded"
              style={{ backgroundColor: subtleSurface, border: `1px solid ${subtleBorder}` }}
            />
          </div>

          <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
            <span style={{ color: mutedFg }}>
              {!isAvailable
                ? 'Source code only'
                : !embeddable
                  ? 'External live site'
                  : !liveGridEnabled
                    ? 'Click to preview live'
                    : qState.deferred3d
                      ? '3D scene · click to inspect'
                      : qState.timedOut
                        ? 'Slow preview · click to open'
                        : isActivelyLoading
                          ? 'Loading live preview...'
                          : qState.queued
                            ? 'Queued...'
                            : 'Live preview ready'}
            </span>
            {qState.deferred3d && liveGridEnabled ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  previewPool.forceLoad(cardId);
                }}
                className="relative z-10 cursor-pointer rounded border border-white/15 bg-[#09090b]/85 px-2 py-0.5 text-[11px] font-medium text-[#f4f4f5] hover:border-[#e7b86b]/70"
              >
                Load 3D
              </button>
            ) : (
              <span style={{ color: safeAccent }}>
                {!embeddable && isAvailable ? 'External' : 'Preview'}
              </span>
            )}
          </div>
        </div>

        {/* Global Edge-Cached WebP Screenshot Thumbnail (Cloudflare Pages / jsDelivr CDN) */}
        {showScreenshot && resolvedThumb && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={resolvedThumb.src}
            alt={template.name}
            width={720}
            height={450}
            loading="lazy"
            decoding="async"
            onError={(e) => {
              const img = e.currentTarget;
              if (resolvedThumb.fallbackSrc && img.src !== resolvedThumb.fallbackSrc) {
                img.src = resolvedThumb.fallbackSrc;
              } else {
                setImgFailed(true);
              }
            }}
            className="absolute inset-0 z-[2] h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />
        )}

        {/* Adaptive Grid Live Iframe */}
        {liveGridEnabled && qState.mounted && canStreamIframe && (
          <iframe
            src={previewUrl}
            title={template.name}
            onLoad={() => previewPool.markLoaded(cardId)}
            sandbox={sandboxAttr}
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
              transition: 'opacity 350ms cubic-bezier(0.22, 1, 0.36, 1)',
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
              {isNewRelease && <NewReleaseBadge className="shrink-0" />}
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
        <div className="mt-5 flex gap-2">
          {(!template.framework || template.framework === 'html') ? (
            <Link
              href={`/labs/?mode=studio&import=${encodeURIComponent(template.id)}`}
              title="Extract sections and customize visually in Studio"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#2a2a35] bg-[#14141b] py-2 text-center text-xs font-medium text-[#e4e4e7] transition-colors hover:border-[#e7b86b]/60 hover:text-white"
            >
              <Hammer className="h-3.5 w-3.5 text-[#e7b86b]" />
              <span>Edit in Studio</span>
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => onPreview()}
              title="Open preview modal"
              className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#2a2a35] bg-[#14141b] py-2 text-center text-xs font-medium text-[#e4e4e7] transition-colors hover:border-[#3f3f4a] hover:text-white"
            >
              <Eye className="h-3.5 w-3.5 text-[#a1a1aa]" />
              <span>Preview</span>
            </button>
          )}
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-[#24242c] bg-[#141418] px-3 py-2 text-center text-xs font-medium text-[#d4d4d8] transition-colors hover:border-[#3f3f4a] hover:text-white"
          >
            Code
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

import {
  createSearchIndex,
  type SearchableTemplate,
  type SearchIndex,
} from '@/lib/smartSearch';

let fullCatalogPromise: Promise<SearchableTemplate[]> | null = null;
let loadedFullCatalog: SearchableTemplate[] | null = null;
let cachedIndex: SearchIndex<SearchableTemplate> | null = null;

export function getLoadedCatalog(): SearchableTemplate[] | null {
  return loadedFullCatalog;
}

export function getLoadedSearchIndex(): SearchIndex<SearchableTemplate> | null {
  if (!cachedIndex && loadedFullCatalog) {
    cachedIndex = createSearchIndex(loadedFullCatalog);
  }
  return cachedIndex;
}

export function fetchFullCatalog(): Promise<SearchableTemplate[]> {
  if (loadedFullCatalog) return Promise.resolve(loadedFullCatalog);
  if (!fullCatalogPromise) {
    fullCatalogPromise = fetch('/data/templates-catalog.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<SearchableTemplate[]>;
      })
      .then((items) => {
        loadedFullCatalog = items;
        cachedIndex = createSearchIndex(items);
        return items;
      })
      .catch((err) => {
        fullCatalogPromise = null;
        throw err;
      });
  }
  return fullCatalogPromise;
}

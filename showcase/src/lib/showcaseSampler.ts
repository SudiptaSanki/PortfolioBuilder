/* eslint-disable @typescript-eslint/no-explicit-any */

export type ShowcaseEra = 'latest' | 'mid-journey' | 'classic';

export interface ShowcaseRowSpec {
  era: ShowcaseEra;
  label: string;
  direction: 'left' | 'right';
  durationSec: number;
  templates: any[];
}

export interface SampleOptions {
  perRow?: number;
  randomize?: boolean;
  exclude3d?: boolean;
  max3dPerRow?: number;
  excludeIds?: string[];
  excludeTags?: string[];
}

function isEmbeddableActive(t: any): boolean {
  const dep = t?.deployment || {};
  if (dep.status && dep.status !== 'active') return false;
  if (dep.embeddable === false) return false;
  return Boolean(t?.id || t?.path);
}

function is3dTemplate(t: any): boolean {
  const tags: string[] = Array.isArray(t?.tags) ? t.tags : [];
  return tags.includes('3d-webgl');
}

function shuffleInPlace<T>(arr: T[]): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

export function partitionTemplatesByEra(
  catalog: any[],
  options: { exclude3d?: boolean; excludeIds?: string[]; excludeTags?: string[] } = {}
): Record<ShowcaseEra, any[]> {
  const excludedIdSet = new Set(options.excludeIds || []);
  const excludedTagSet = new Set(options.excludeTags || []);

  const eligible = (catalog || []).filter((t) => {
    if (!isEmbeddableActive(t)) return false;
    if (options.exclude3d && is3dTemplate(t)) return false;
    if (excludedIdSet.size > 0 && excludedIdSet.has(String(t?.id || ''))) return false;
    if (excludedTagSet.size > 0 && Array.isArray(t?.tags)) {
      if (t.tags.some((tag: string) => excludedTagSet.has(tag))) return false;
    }
    return true;
  });

  const latest: any[] = [];
  const midJourney: any[] = [];
  const classic: any[] = [];

  for (const t of eligible) {
    const reg = String(t.registeredAt || '');
    if (reg >= '2026-12-10') {
      latest.push(t);
    } else if (reg >= '2026-12-01') {
      midJourney.push(t);
    } else {
      classic.push(t);
    }
  }

  return {
    latest,
    'mid-journey': midJourney,
    classic,
  };
}

function pickDiverse(
  primary: any[],
  fallback: any[],
  count: number,
  usedIds: Set<string>,
  randomize: boolean,
  max3d: number
): any[] {
  const ordered = randomize ? shuffleInPlace([...primary]) : [...primary];
  const chosen: any[] = [];
  const seenCats = new Map<string, number>();
  let count3d = 0;

  const tryPick = (list: any[], maxPerCat: number) => {
    for (const item of list) {
      if (chosen.length >= count) break;
      const id = String(item.id || item.path || item.name);
      if (usedIds.has(id)) continue;
      const heavy = is3dTemplate(item);
      if (heavy && count3d >= max3d) continue;
      const cat = String(item.category || 'other');
      const catCount = seenCats.get(cat) || 0;
      if (catCount >= maxPerCat) continue;

      usedIds.add(id);
      seenCats.set(cat, catCount + 1);
      if (heavy) count3d++;
      chosen.push(item);
    }
  };

  // Pass 1: maximize industry diversity (1 per category)
  tryPick(ordered, 1);
  // Pass 2: allow up to 2 per category within the same era
  if (chosen.length < count) tryPick(ordered, 2);
  // Pass 3: any remaining in the era
  if (chosen.length < count) tryPick(ordered, count);
  // Pass 4: fallback from broader catalog (e.g. during SSR on 32-item featured subset)
  if (chosen.length < count && fallback.length > 0) {
    const fb = randomize ? shuffleInPlace([...fallback]) : [...fallback];
    tryPick(fb, count);
  }

  return chosen;
}

export function sampleShowcaseRows(
  catalog: any[],
  opts: SampleOptions = {}
): ShowcaseRowSpec[] {
  const perRow = opts.perRow ?? 6;
  const randomize = Boolean(opts.randomize);
  const exclude3d = Boolean(opts.exclude3d);
  const max3dPerRow = exclude3d ? 0 : (opts.max3dPerRow ?? 1);

  const buckets = partitionTemplatesByEra(catalog, {
    exclude3d,
    excludeIds: opts.excludeIds,
    excludeTags: opts.excludeTags,
  });
  const allEligible = [...buckets.latest, ...buckets['mid-journey'], ...buckets.classic];
  const usedIds = new Set<string>();

  const latestPicks = pickDiverse(
    buckets.latest,
    allEligible,
    perRow,
    usedIds,
    randomize,
    max3dPerRow
  );
  const midPicks = pickDiverse(
    buckets['mid-journey'],
    allEligible,
    perRow,
    usedIds,
    randomize,
    max3dPerRow
  );
  const classicPicks = pickDiverse(
    buckets.classic,
    allEligible,
    perRow,
    usedIds,
    randomize,
    max3dPerRow
  );

  return [
    {
      era: 'latest',
      label: 'Latest releases',
      direction: 'left',
      durationSec: 44,
      templates: latestPicks,
    },
    {
      era: 'mid-journey',
      label: 'Mid-journey builds',
      direction: 'right',
      durationSec: 50,
      templates: midPicks,
    },
    {
      era: 'classic',
      label: 'Classic archive',
      direction: 'left',
      durationSec: 56,
      templates: classicPicks,
    },
  ];
}

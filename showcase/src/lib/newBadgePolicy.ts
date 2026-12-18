import defaultPolicy from '@/data/new-badge-policy.json';

export type CatalogEntityType = 'template' | 'component' | 'pack' | 'tool';

export interface NewBadgePolicyConfig {
  baselineEpoch: string;
  freshnessWindowDays: number;
  maxVisibleBadgesPerView: number;
  allowedEntityTypes: string[];
  baselineCounts?: {
    templates?: number;
    components?: number;
    packs?: number;
    tools?: number;
  };
}

export interface BadgeCandidateItem {
  id: string;
  registeredAt?: string | null;
}

const ALLOWED_SET = new Set<string>(['template', 'component', 'pack', 'tool']);
const ISO_DATE_RE = /^(\d{4})-(\d{2})-(\d{2})/;

export function parseUtcDayMs(raw?: string | null): number | null {
  if (!raw || typeof raw !== 'string') return null;
  const match = raw.trim().match(ISO_DATE_RE);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const ms = Date.UTC(year, month, day);
  return Number.isFinite(ms) ? ms : null;
}

export function getTodayUtcIso(): string {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Evaluates whether a single catalog item qualifies for an automated "New" badge.
 *
 * Safeguards:
 * 1. Strict entity whitelist: Only 'template', 'component', 'pack', and 'tool' qualify.
 *    Website UI edits (pages, buttons, headers, docs) never have an allowed entityType.
 * 2. Baseline epoch cutoff: Items registered on or before baselineEpoch (v1 catalog wave)
 *    never show false "New" badges.
 * 3. Rolling freshness window: Badges automatically expire after freshnessWindowDays (14d).
 */
export function isItemEligibleForNewBadge(
  params: {
    entityType: string;
    registeredAt?: string | null;
    nowIso?: string;
  },
  policy: NewBadgePolicyConfig = defaultPolicy
): boolean {
  const { entityType, registeredAt } = params;
  if (!entityType || !ALLOWED_SET.has(entityType)) return false;
  if (!policy.allowedEntityTypes.includes(entityType)) return false;

  const itemMs = parseUtcDayMs(registeredAt);
  const baselineMs = parseUtcDayMs(policy.baselineEpoch);
  if (itemMs === null || baselineMs === null) return false;

  // Must be strictly newer than the v1 baseline snapshot date
  if (itemMs <= baselineMs) return false;

  const nowMs = parseUtcDayMs(params.nowIso || getTodayUtcIso());
  if (nowMs === null) return false;

  const ageDays = Math.floor((nowMs - itemMs) / 86_400_000);
  // Allow -1 day clock skew across UTC/local timezones up to freshnessWindowDays
  return ageDays >= -1 && ageDays <= policy.freshnessWindowDays;
}

/**
 * Computes the capped set of IDs that should render a visible "New" badge on a catalog view,
 * preventing visual badge floods when large batches are merged on the same day.
 */
export function computeNewBadgeSelection<T extends BadgeCandidateItem>(
  items: readonly T[],
  options: {
    entityType: string;
    nowIso?: string;
    policy?: NewBadgePolicyConfig;
  }
): {
  badgedIds: Set<string>;
  allEligibleIds: Set<string>;
  totalNewCount: number;
} {
  const policy = options.policy || defaultPolicy;
  const nowIso = options.nowIso || getTodayUtcIso();

  if (!ALLOWED_SET.has(options.entityType)) {
    return { badgedIds: new Set(), allEligibleIds: new Set(), totalNewCount: 0 };
  }

  const eligible: { id: string; ms: number }[] = [];
  for (const item of items) {
    if (!item?.id) continue;
    if (
      isItemEligibleForNewBadge(
        {
          entityType: options.entityType,
          registeredAt: item.registeredAt,
          nowIso,
        },
        policy
      )
    ) {
      eligible.push({
        id: item.id,
        ms: parseUtcDayMs(item.registeredAt) || 0,
      });
    }
  }

  // Sort newest registration date first, then deterministic ID tie-break
  eligible.sort((a, b) => b.ms - a.ms || a.id.localeCompare(b.id));

  const allEligibleIds = new Set(eligible.map((e) => e.id));
  const cap = Math.max(1, policy.maxVisibleBadgesPerView || 24);
  const badgedIds = new Set(eligible.slice(0, cap).map((e) => e.id));

  return {
    badgedIds,
    allEligibleIds,
    totalNewCount: eligible.length,
  };
}

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const policyPath = path.join(__dirname, '..', 'registry', 'new-badge-policy.json');
const policy = JSON.parse(fs.readFileSync(policyPath, 'utf8'));

// Mirror pure evaluation logic in CommonJS so node --test runs directly without TS compilation
function parseUtcDayMs(raw) {
  if (!raw || typeof raw !== 'string') return null;
  const m = raw.trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return null;
  return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}

function isItemEligibleForNewBadge({ entityType, registeredAt, nowIso }, cfg = policy) {
  if (!cfg.allowedEntityTypes.includes(entityType)) return false;
  const itemMs = parseUtcDayMs(registeredAt);
  const baseMs = parseUtcDayMs(cfg.baselineEpoch);
  const nowMs = parseUtcDayMs(nowIso);
  if (itemMs === null || baseMs === null || nowMs === null) return false;
  if (itemMs <= baseMs) return false;
  const ageDays = Math.floor((nowMs - itemMs) / 86_400_000);
  return ageDays >= -1 && ageDays <= cfg.freshnessWindowDays;
}

function computeNewBadgeSelection(items, { entityType, nowIso, cfg = policy }) {
  if (!cfg.allowedEntityTypes.includes(entityType)) {
    return { badgedIds: new Set(), allEligibleIds: new Set(), totalNewCount: 0 };
  }
  const eligible = items
    .filter((item) => isItemEligibleForNewBadge({ entityType, registeredAt: item.registeredAt, nowIso }, cfg))
    .map((item) => ({ id: item.id, ms: parseUtcDayMs(item.registeredAt) }))
    .sort((a, b) => b.ms - a.ms || a.id.localeCompare(b.id));
  return {
    badgedIds: new Set(eligible.slice(0, cfg.maxVisibleBadgesPerView).map((x) => x.id)),
    allEligibleIds: new Set(eligible.map((x) => x.id)),
    totalNewCount: eligible.length,
  };
}

test('New badge policy: website UI, buttons, and navigation entities never receive badges', () => {
  for (const forbiddenType of ['ui', 'button', 'page', 'header', 'nav', 'doc', '']) {
    assert.equal(
      isItemEligibleForNewBadge({
        entityType: forbiddenType,
        registeredAt: '2026-12-20',
        nowIso: '2026-12-20',
      }),
      false,
      `Expected entityType="${forbiddenType}" to be rejected`
    );
  }
});

test('New badge policy: historical 2026-12-13 bulk templates and baseline date do not flood UI', () => {
  assert.equal(
    isItemEligibleForNewBadge({
      entityType: 'template',
      registeredAt: '2026-12-13',
      nowIso: '2026-12-18',
    }),
    false
  );
  assert.equal(
    isItemEligibleForNewBadge({
      entityType: 'template',
      registeredAt: '2026-12-18',
      nowIso: '2026-12-19',
    }),
    false
  );
});

test('New badge policy: future added templates, components, packs, and tools automatically light up and expire after 14 days', () => {
  for (const entityType of ['template', 'component', 'pack', 'tool']) {
    assert.equal(
      isItemEligibleForNewBadge({
        entityType,
        registeredAt: '2026-12-19',
        nowIso: '2026-12-25',
      }),
      true,
      `Expected newly added ${entityType} within 14d window to qualify`
    );

    // Day 15 -> automatically expires without code changes
    assert.equal(
      isItemEligibleForNewBadge({
        entityType,
        registeredAt: '2026-12-19',
        nowIso: '2027-01-03',
      }),
      false,
      `Expected ${entityType} older than 14 days to auto-expire`
    );
  }
});

test('New badge policy: bulk-import wave caps default visible badges at 24 while tracking full count', () => {
  const bulkWave = Array.from({ length: 40 }, (_, i) => ({
    id: `tpl-future-${String(i + 1).padStart(2, '0')}`,
    registeredAt: '2026-12-22',
  }));
  const res = computeNewBadgeSelection(bulkWave, {
    entityType: 'template',
    nowIso: '2026-12-24',
  });
  assert.equal(res.totalNewCount, 40);
  assert.equal(res.allEligibleIds.size, 40);
  assert.equal(res.badgedIds.size, 24);
});

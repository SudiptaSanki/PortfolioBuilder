/**
 * Finding model and scoring.
 *
 * A finding is one rule violation: stable id, severity, weight, evidence
 * lines, and an actionable fix. The score starts at 100 and subtracts a
 * weighted penalty per finding with diminishing returns for repeated hits.
 */

export const SEVERITY_ORDER = ['critical', 'high', 'medium', 'low', 'info'];

export const SEVERITY_RANK = { critical: 4, high: 3, medium: 2, low: 1, info: 0 };

export const DEFAULT_WEIGHTS = { critical: 12, high: 9, medium: 6, low: 3, info: 1 };

export const GRADE_BANDS = [
  { grade: 'A+', min: 97 },
  { grade: 'A', min: 93 },
  { grade: 'B', min: 85 },
  { grade: 'C', min: 75 },
  { grade: 'D', min: 60 },
  { grade: 'F', min: 0 },
];

export const DEFAULT_THRESHOLD = 85;

/** Grade for a numeric score. */
export function gradeFor(score) {
  const value = Number(score) || 0;
  return GRADE_BANDS.find((band) => value >= band.min)?.grade || 'F';
}

/**
 * Create a normalised finding.
 *
 * @param {{
 *   id: string, title?: string, category?: string, severity?: string, weight?: number,
 *   message?: string, fix?: string, evidence?: Array<object>, count?: number,
 *   source?: string, docs?: string, tags?: string[]
 * }} input
 */
export function createFinding(input) {
  if (!input || !input.id) throw new Error('A finding needs an id.');
  const severity = SEVERITY_ORDER.includes(input.severity) ? input.severity : 'medium';
  const evidence = Array.isArray(input.evidence) ? input.evidence.filter(Boolean) : [];
  const count = Math.max(input.count ?? evidence.length, 0);
  const maxEvidence = input.maxEvidence ?? 8;
  return {
    id: input.id,
    title: input.title || input.id,
    category: input.category || 'general',
    severity,
    weight: Number.isFinite(input.weight) ? input.weight : DEFAULT_WEIGHTS[severity],
    message: input.message || input.title || input.id,
    fix: input.fix || '',
    count,
    evidence: evidence.slice(0, maxEvidence),
    evidenceTruncated: evidence.length > maxEvidence,
    source: input.source || 'design',
    docs: input.docs || null,
    tags: input.tags || [],
  };
}

/** Sort findings worst-first, deterministically. */
export function compareFindings(a, b) {
  const severity = (SEVERITY_RANK[b.severity] ?? 0) - (SEVERITY_RANK[a.severity] ?? 0);
  if (severity !== 0) return severity;
  if ((b.weight || 0) !== (a.weight || 0)) return (b.weight || 0) - (a.weight || 0);
  if ((b.count || 0) !== (a.count || 0)) return (b.count || 0) - (a.count || 0);
  return a.id.localeCompare(b.id);
}

/** Penalty for one finding: weight scaled by how often the pattern repeats. */
export function penaltyFor(finding) {
  const weight = Number(finding.weight) || 0;
  const hits = Math.max(1, Number(finding.count) || 1);
  const factor = Math.min(1.5, 0.6 + 0.18 * (hits - 1));
  return Math.round(weight * factor * 100) / 100;
}

/** Aggregate counts by severity and category. */
export function summarizeFindings(findings) {
  const bySeverity = { critical: 0, high: 0, medium: 0, low: 0, info: 0 };
  const byCategory = {};
  const bySource = {};
  for (const finding of findings) {
    bySeverity[finding.severity] = (bySeverity[finding.severity] || 0) + 1;
    byCategory[finding.category] = (byCategory[finding.category] || 0) + 1;
    bySource[finding.source] = (bySource[finding.source] || 0) + 1;
  }
  return { total: findings.length, bySeverity, byCategory, bySource };
}

/**
 * Score a list of findings.
 *
 * @param {Array} findings
 * @param {{threshold?: number}} [options]
 * @returns {{score: number, grade: string, passed: boolean, threshold: number,
 *   penalty: number, bySeverity: object, byCategory: object, bySource: object,
 *   total: number, worst: string|null}}
 */
export function scoreFindings(findings, options = {}) {
  const threshold = Number.isFinite(options.threshold) ? options.threshold : DEFAULT_THRESHOLD;
  const list = [...findings].sort(compareFindings);
  const penalty = list.reduce((total, finding) => total + penaltyFor(finding), 0);
  const score = Math.max(0, Math.min(100, Math.round(100 - penalty)));
  const summary = summarizeFindings(list);
  return {
    score,
    grade: gradeFor(score),
    passed: score >= threshold,
    threshold,
    penalty: Math.round(penalty * 100) / 100,
    total: summary.total,
    bySeverity: summary.bySeverity,
    byCategory: summary.byCategory,
    bySource: summary.bySource,
    worst: list[0]?.id || null,
  };
}

/** Human summary line such as `78/100 (grade C, 3 high, 2 medium)`. */
export function scoreLine(result) {
  const parts = [];
  if (result.bySeverity?.critical) parts.push(`${result.bySeverity.critical} critical`);
  if (result.bySeverity?.high) parts.push(`${result.bySeverity.high} high`);
  if (result.bySeverity?.medium) parts.push(`${result.bySeverity.medium} medium`);
  if (result.bySeverity?.low) parts.push(`${result.bySeverity.low} low`);
  const detail = parts.length ? parts.join(', ') : 'no findings';
  return `${result.score}/100 (grade ${result.grade}, ${detail})`;
}

/**
 * scripts/similarity/ai-analyzer.js
 * Layer 2 Semantic Similarity Analyzer with Persistent Pair Caching,
 * Tiered Fast -> Strong Escalation, and Token Usage Tracking.
 */

const fs = require('fs');
const path = require('path');
const { AdaptiveLLMRouter } = require('./llm-provider');

const repoRoot = path.resolve(__dirname, '..', '..');
const aiCachePath = path.join(repoRoot, 'registry', 'cache', 'ai-similarity-cache.json');
const aiUsagePath = path.join(repoRoot, 'registry', 'reports', 'ai-usage.json');

const SYSTEM_PROMPT = [
  'You are a senior frontend design and engineering reviewer auditing portfolio templates and UI components for Portfolio Builder.',
  'Compare the submitted item against its closest existing matches using structural layout, visual architecture, interactive behavior, and user purpose.',
  'Distinguish carefully between:',
  '- exact_duplicate: essentially identical structure and behavior with cosmetic or copy-only edits',
  '- near_duplicate: minor CSS/palette/typography tweaks without meaningful layout or functional novelty',
  '- valid_variation: shares structural lineage or shell but delivers a meaningfully distinct use case, domain interaction, or visual system',
  '- reusable_component: overlaps functionally with an existing widget/component pattern',
  '- genuinely_new: distinct architecture and purpose',
  'Return strictly valid JSON with keys:',
  '{"classification":"exact_duplicate|near_duplicate|valid_variation|reusable_component|genuinely_new","similarityScore":0-100,"confidence":"high|medium|low","reasonsForSimilarity":["..."],"meaningfulDifferences":["..."],"recommendedAction":"approve|review_variation|request_differentiation|reject_duplicate"}',
].join('\n');

function readJson(p, fallback) {
  if (!fs.existsSync(p)) return fallback;
  try {
    return JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch {
    return fallback;
  }
}

function saveJson(p, data) {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function compactDigestForPrompt(fp) {
  return {
    id: fp.id,
    kind: fp.kind,
    name: fp.name,
    category: fp.category,
    role: fp.role,
    stack: fp.stack,
    pageCount: fp.pageCount,
    behaviors: fp.behaviors,
    layoutSummary: fp.digest?.layoutSummary || '',
    domOutline: (fp.digest?.outline || '').slice(0, 320),
    description: fp.digest?.description || '',
  };
}

class SemanticSimilarityAnalyzer {
  constructor({ router = new AdaptiveLLMRouter(), cachePath = aiCachePath, usagePath = aiUsagePath } = {}) {
    this.router = router;
    this.cachePath = cachePath;
    this.usagePath = usagePath;
    this.cache = readJson(cachePath, {});
    this.usage = readJson(usagePath, {
      totalCalls: 0,
      cacheHits: 0,
      totalTokens: 0,
      escalations: 0,
      providerStats: {},
    });
    this.callsThisRun = 0;
  }

  getPairCacheKey(sourceFp, topMatchFp) {
    return `${sourceFp.id}:${sourceFp.codeHash || sourceFp.dirStamp}::${topMatchFp.id}:${topMatchFp.codeHash || topMatchFp.dirStamp}`;
  }

  async analyzeAmbiguousSubmission({ sourceFp, matches, matchFingerprintsMap, dryRun = false }) {
    const thresholds = this.router.config.thresholds || {};
    const maxCalls = Number(process.env.AI_MAX_CALLS || thresholds.maxAiCallsPerRun || 25);
    const topMatch = matches[0];
    const topMatchFp = matchFingerprintsMap.get(topMatch.matchId);
    const cacheKey = this.getPairCacheKey(sourceFp, topMatchFp);

    if (this.cache[cacheKey]) {
      this.usage.cacheHits += 1;
      saveJson(this.usagePath, this.usage);
      return { ...this.cache[cacheKey], cached: true };
    }

    if (dryRun || !this.router.hasAnyProvider() || this.callsThisRun >= maxCalls) {
      return {
        aiEvaluated: false,
        reason: dryRun
          ? 'ai_disabled_by_flag'
          : this.callsThisRun >= maxCalls
            ? 'max_calls_budget_reached'
            : 'no_api_providers_configured',
        classification: topMatch.score >= 0.85 ? 'near_duplicate' : 'valid_variation',
        similarityScore: Math.round(topMatch.score * 100),
        confidence: 'low',
        reasonsForSimilarity: topMatch.reasons,
        meaningfulDifferences: ['Pending human or configured LLM review'],
        recommendedAction: 'review_variation',
        cached: false,
      };
    }

    const userPrompt = JSON.stringify({
      submitted: compactDigestForPrompt(sourceFp),
      closestExistingMatches: matches.map((m) => ({
        deterministicScore: m.score,
        deterministicReasons: m.reasons,
        item: compactDigestForPrompt(matchFingerprintsMap.get(m.matchId)),
      })),
    });

    this.callsThisRun += 1;
    let res = await this.router.completeJson({
      tier: 'fast',
      systemPrompt: SYSTEM_PROMPT,
      userPrompt,
    });

    if (!res.ok) {
      return {
        aiEvaluated: false,
        reason: res.reason,
        attempts: res.attempts,
        classification: topMatch.score >= 0.85 ? 'near_duplicate' : 'valid_variation',
        similarityScore: Math.round(topMatch.score * 100),
        confidence: 'low',
        reasonsForSimilarity: topMatch.reasons,
        meaningfulDifferences: ['All configured LLM endpoints failed or hit cooldown; fell back to deterministic analysis'],
        recommendedAction: 'review_variation',
        cached: false,
      };
    }

    this.trackUsage(res);

    // Escalate to strong tier only when uncertain or in the gray zone
    const escLow = (thresholds.escalateStrongLow ?? 0.60) * 100;
    const escHigh = (thresholds.escalateStrongHigh ?? 0.85) * 100;
    const aiScore = Number(res.data?.similarityScore ?? Math.round(topMatch.score * 100));
    const needsStrong =
      (res.data?.confidence === 'low' || (aiScore >= escLow && aiScore <= escHigh)) &&
      this.callsThisRun < maxCalls &&
      this.router.getConfiguredNodes('strong').length > 0;

    if (needsStrong) {
      this.callsThisRun += 1;
      const strongRes = await this.router.completeJson({
        tier: 'strong',
        systemPrompt: SYSTEM_PROMPT,
        userPrompt,
      });
      if (strongRes.ok) {
        this.usage.escalations += 1;
        this.trackUsage(strongRes);
        res = strongRes;
      }
    }

    const finalResult = {
      aiEvaluated: true,
      providerNode: res.nodeId,
      model: res.model,
      tokens: res.tokens,
      classification: res.data?.classification || 'valid_variation',
      similarityScore: Number(res.data?.similarityScore ?? Math.round(topMatch.score * 100)),
      confidence: res.data?.confidence || 'medium',
      reasonsForSimilarity: Array.isArray(res.data?.reasonsForSimilarity) ? res.data.reasonsForSimilarity : topMatch.reasons,
      meaningfulDifferences: Array.isArray(res.data?.meaningfulDifferences) ? res.data.meaningfulDifferences : [],
      recommendedAction: res.data?.recommendedAction || 'review_variation',
      analyzedAt: new Date().toISOString(),
      cached: false,
    };

    this.cache[cacheKey] = finalResult;
    saveJson(this.cachePath, this.cache);
    saveJson(this.usagePath, this.usage);
    return finalResult;
  }

  trackUsage(res) {
    this.usage.totalCalls += 1;
    this.usage.totalTokens += res.tokens || 0;
    const p = this.usage.providerStats[res.nodeId] || { calls: 0, tokens: 0, model: res.model };
    p.calls += 1;
    p.tokens += res.tokens || 0;
    p.model = res.model;
    this.usage.providerStats[res.nodeId] = p;
    saveJson(this.usagePath, this.usage);
  }
}

module.exports = { SemanticSimilarityAnalyzer, compactDigestForPrompt };

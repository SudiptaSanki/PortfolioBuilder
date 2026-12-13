const { describe, it, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { AdaptiveLLMRouter } = require('../scripts/similarity/llm-provider');
const { SemanticSimilarityAnalyzer } = require('../scripts/similarity/ai-analyzer');

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'pb-router-test-'));

after(() => {
  try {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  } catch {
    // Ignore cleanup errors
  }
});

function makeConfigFile() {
  const cfgPath = path.join(tmpDir, 'router-config.json');
  fs.writeFileSync(
    cfgPath,
    JSON.stringify({
      thresholds: {
        exactDuplicate: 0.98,
        ambiguousLow: 0.35,
        escalateStrongLow: 0.6,
        escalateStrongHigh: 0.85,
        maxAiCallsPerRun: 10,
      },
      cooldownsSeconds: { rateLimit429: 120, serverError: 60, quota402: 3600 },
      nodes: [
        {
          id: 'mock-fast-1',
          tier: 'fast',
          protocol: 'openai-compatible',
          baseUrl: 'https://fast-1.invalid/v1',
          apiKeyEnv: 'TEST_ROUTER_KEY',
          model: 'fast-model-1',
          priorityWeight: 1.0,
        },
        {
          id: 'mock-fast-2',
          tier: 'fast',
          protocol: 'openai-compatible',
          baseUrl: 'https://fast-2.invalid/v1',
          apiKeyEnv: 'TEST_ROUTER_KEY',
          model: 'fast-model-2',
          priorityWeight: 0.9,
        },
        {
          id: 'mock-fast-3',
          tier: 'fast',
          protocol: 'gemini',
          baseUrl: 'https://fast-3.invalid/v1beta',
          apiKeyEnv: 'TEST_ROUTER_KEY',
          model: 'gemini-2.0-flash',
          priorityWeight: 0.8,
        },
        {
          id: 'mock-strong-1',
          tier: 'strong',
          protocol: 'anthropic',
          baseUrl: 'https://strong-1.invalid/v1',
          apiKeyEnv: 'TEST_ROUTER_KEY',
          model: 'claude-3-7-sonnet',
          priorityWeight: 1.0,
        },
      ],
    }),
    'utf8'
  );
  return cfgPath;
}

describe('Adaptive LLM Router & Semantic Similarity Caching', () => {
  it('fails over from HTTP 429 and 500 nodes to healthy fallback and applies cooldowns', async () => {
    const prevKey = process.env.TEST_ROUTER_KEY;
    process.env.TEST_ROUTER_KEY = 'test-ephemeral-token';
    try {
      const cfgPath = makeConfigFile();
      const healthPath = path.join(tmpDir, 'health-1.json');
      const calledUrls = [];

      const mockFetch = async (url) => {
        calledUrls.push(url);
        if (url.includes('fast-1.invalid')) {
          return { ok: false, status: 429, json: async () => ({}) };
        }
        if (url.includes('fast-2.invalid')) {
          return { ok: false, status: 500, json: async () => ({}) };
        }
        if (url.includes('fast-3.invalid')) {
          return {
            ok: true,
            status: 200,
            json: async () => ({
              candidates: [{ content: { parts: [{ text: '{"classification":"valid_variation","similarityScore":52,"confidence":"high"}' }] } }],
              usageMetadata: { promptTokenCount: 120, candidatesTokenCount: 45 },
            }),
          };
        }
        throw new Error(`Unexpected URL: ${url}`);
      };

      const router = new AdaptiveLLMRouter({ configPath: cfgPath, healthPath, fetchImpl: mockFetch });
      const res1 = await router.completeJson({ tier: 'fast', systemPrompt: 'sys', userPrompt: 'usr' });

      assert.equal(res1.ok, true);
      assert.equal(res1.nodeId, 'mock-fast-3');
      assert.equal(res1.tokens, 165);
      assert.equal(res1.attempts.length, 3);
      assert.equal(res1.attempts[0].status, 429);
      assert.equal(res1.attempts[1].status, 500);

      // Next request should skip cooled-down fast-1 and fast-2 and hit fast-3 immediately
      calledUrls.length = 0;
      const res2 = await router.completeJson({ tier: 'fast', systemPrompt: 'sys', userPrompt: 'usr' });
      assert.equal(res2.ok, true);
      assert.equal(calledUrls.length, 1);
      assert.ok(calledUrls[0].includes('fast-3.invalid'));
    } finally {
      if (prevKey === undefined) delete process.env.TEST_ROUTER_KEY;
      else process.env.TEST_ROUTER_KEY = prevKey;
    }
  });

  it('escalates uncertain fast-tier reviews to strong tier and caches repeat pair lookups', async () => {
    const prevKey = process.env.TEST_ROUTER_KEY;
    process.env.TEST_ROUTER_KEY = 'test-ephemeral-token';
    try {
      const cfgPath = makeConfigFile();
      const healthPath = path.join(tmpDir, 'health-2.json');
      const cachePath = path.join(tmpDir, 'cache-2.json');
      const usagePath = path.join(tmpDir, 'usage-2.json');

      let fetchCalls = 0;
      const mockFetch = async (url) => {
        fetchCalls += 1;
        if (url.includes('fast-1.invalid')) {
          return {
            ok: true,
            status: 200,
            json: async () => ({
              choices: [
                {
                  message: {
                    content: JSON.stringify({
                      classification: 'near_duplicate',
                      similarityScore: 74,
                      confidence: 'low',
                      reasonsForSimilarity: ['Shared grid layout'],
                      meaningfulDifferences: ['Different hero typography'],
                      recommendedAction: 'review_variation',
                    }),
                  },
                },
              ],
              usage: { total_tokens: 210 },
            }),
          };
        }
        if (url.includes('strong-1.invalid')) {
          return {
            ok: true,
            status: 200,
            json: async () => ({
              content: [
                {
                  text: JSON.stringify({
                    classification: 'valid_variation',
                    similarityScore: 68,
                    confidence: 'high',
                    reasonsForSimilarity: ['Shared two-column bento structure'],
                    meaningfulDifferences: ['Interactive WebGL shader hero and distinct navigation'],
                    recommendedAction: 'approve',
                  }),
                },
              ],
              usage: { input_tokens: 240, output_tokens: 90 },
            }),
          };
        }
        throw new Error(`Unexpected URL: ${url}`);
      };

      const router = new AdaptiveLLMRouter({ configPath: cfgPath, healthPath, fetchImpl: mockFetch });
      const analyzer = new SemanticSimilarityAnalyzer({ router, cachePath, usagePath });

      const fpA = { id: 'sub-a', kind: 'template', name: 'Sub A', codeHash: 'aaa111', digest: {} };
      const fpB = { id: 'exist-b', kind: 'template', name: 'Exist B', codeHash: 'bbb222', digest: {} };
      const map = new Map([
        ['sub-a', fpA],
        ['exist-b', fpB],
      ]);
      const matches = [{ matchId: 'exist-b', matchName: 'Exist B', score: 0.72, reasons: ['Shared DOM'] }];

      const first = await analyzer.analyzeAmbiguousSubmission({ sourceFp: fpA, matches, matchFingerprintsMap: map });
      assert.equal(first.aiEvaluated, true);
      assert.equal(first.providerNode, 'mock-strong-1');
      assert.equal(first.classification, 'valid_variation');
      assert.equal(first.cached, false);
      assert.equal(fetchCalls, 2); // 1 fast + 1 strong escalation
      assert.equal(analyzer.usage.escalations, 1);

      // Second call for exact same pair should hit cache with 0 network calls
      const second = await analyzer.analyzeAmbiguousSubmission({ sourceFp: fpA, matches, matchFingerprintsMap: map });
      assert.equal(second.cached, true);
      assert.equal(fetchCalls, 2);
      assert.equal(analyzer.usage.cacheHits, 1);
    } finally {
      if (prevKey === undefined) delete process.env.TEST_ROUTER_KEY;
      else process.env.TEST_ROUTER_KEY = prevKey;
    }
  });
});

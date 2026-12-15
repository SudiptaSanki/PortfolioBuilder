/**
 * scripts/similarity/llm-provider.js
 * Multi-Provider Adaptive Fallback Router ("Omni-Router" + Free-Tier API Mesh).
 *
 * Features:
 *  - Zero hardcoded API keys: reads credentials strictly from environment variables.
 *  - Supports OmniRoute / LiteLLM / OpenRouter / Groq / Cerebras / Mistral / OpenAI
 *    (openai-compatible), Google Gemini REST API, and Anthropic Messages API.
 *  - Custom dynamic nodes can be injected via AI_PROVIDERS_JSON environment variable.
 *  - Weighted adaptive routing: ranks healthy nodes in the requested tier ('fast' | 'strong')
 *    using priorityWeight * learnedReliability / latencyFactor, automatically failing over
 *    on 429 rate-limit, 402 quota exhaustion, 5xx errors, or network timeouts with cooldowns.
 */

const fs = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '..', '..');
const defaultConfigPath = path.join(repoRoot, 'registry', 'ai-router.config.json');
const defaultHealthPath = path.join(repoRoot, 'registry', 'cache', 'ai-router-health.json');

function loadRouterConfig(configPath = defaultConfigPath) {
  const base = fs.existsSync(configPath)
    ? JSON.parse(fs.readFileSync(configPath, 'utf8'))
    : { thresholds: {}, cooldownsSeconds: {}, nodes: [] };

  let nodes = Array.isArray(base.nodes) ? [...base.nodes] : [];
  if (process.env.AI_PROVIDERS_JSON) {
    try {
      const extra = JSON.parse(process.env.AI_PROVIDERS_JSON);
      if (Array.isArray(extra)) nodes = [...extra, ...nodes];
    } catch {
      console.warn('[ai-router] Ignoring invalid AI_PROVIDERS_JSON environment variable.');
    }
  }
  return { ...base, nodes };
}

function loadHealthState(healthPath = defaultHealthPath) {
  if (!fs.existsSync(healthPath)) return {};
  try {
    return JSON.parse(fs.readFileSync(healthPath, 'utf8'));
  } catch {
    return {};
  }
}

function saveHealthState(state, healthPath = defaultHealthPath) {
  fs.mkdirSync(path.dirname(healthPath), { recursive: true });
  fs.writeFileSync(healthPath, JSON.stringify(state, null, 2) + '\n', 'utf8');
}

function resolveNodeRuntime(node) {
  const apiKey = node.apiKeyEnv ? (process.env[node.apiKeyEnv] || '').trim() : '';
  const baseUrl =
    (node.baseUrlEnv && process.env[node.baseUrlEnv]?.trim()) ||
    node.baseUrl ||
    node.defaultBaseUrl ||
    '';
  const model =
    (node.modelEnv && process.env[node.modelEnv]?.trim()) ||
    node.model ||
    '';

  // OmniRoute local gateways may run with either an API key or explicit OMNI_ROUTER_URL
  const isEnabled =
    node.id.startsWith('omni-router')
      ? Boolean(process.env.OMNI_ROUTER_URL || apiKey)
      : Boolean(apiKey);

  return { ...node, apiKey, baseUrl: baseUrl.replace(/\/+$/, ''), model, isEnabled };
}

function scoreNode(node, healthRecord, nowMs) {
  const h = healthRecord || { successes: 0, failures: 0, avgLatencyMs: 1200, cooldownUntil: 0 };
  if (h.cooldownUntil && h.cooldownUntil > nowMs) {
    return -1; // In cooldown, skip unless zero healthy nodes exist
  }
  // Bayesian-smoothed reliability prior (starts optimistic at 0.9)
  const reliability = (h.successes + 4.5) / (h.successes + h.failures + 5.0);
  const latencyPenalty = 1 / (1 + (h.avgLatencyMs || 1200) / 4500);
  const baseWeight = typeof node.priorityWeight === 'number' ? node.priorityWeight : 0.8;
  return baseWeight * reliability * latencyPenalty;
}

class AdaptiveLLMRouter {
  constructor({ configPath = defaultConfigPath, healthPath = defaultHealthPath, fetchImpl = globalThis.fetch } = {}) {
    this.config = loadRouterConfig(configPath);
    this.healthPath = healthPath;
    this.health = loadHealthState(healthPath);
    this.fetchImpl = fetchImpl;
  }

  getConfiguredNodes(tier) {
    const preferredProvider = (process.env.AI_PROVIDER || '').trim().toLowerCase();
    const now = Date.now();
    const candidates = this.config.nodes
      .filter((n) => !tier || n.tier === tier)
      .map(resolveNodeRuntime)
      .filter((n) => n.isEnabled && n.baseUrl && n.model);

    return candidates
      .map((node) => {
        let score = scoreNode(node, this.health[node.id], now);
        if (preferredProvider && node.id.toLowerCase().includes(preferredProvider) && score > 0) {
          score *= 1.35;
        }
        return { node, score };
      })
      .filter((x) => x.score >= 0)
      .sort((a, b) => b.score - a.score)
      .map((x) => x.node);
  }

  hasAnyProvider() {
    return this.getConfiguredNodes('fast').length > 0 || this.getConfiguredNodes('strong').length > 0;
  }

  recordSuccess(nodeId, latencyMs) {
    const h = this.health[nodeId] || { successes: 0, failures: 0, avgLatencyMs: latencyMs, cooldownUntil: 0 };
    h.successes += 1;
    h.avgLatencyMs = Math.round(h.avgLatencyMs * 0.7 + latencyMs * 0.3);
    h.cooldownUntil = 0;
    this.health[nodeId] = h;
    saveHealthState(this.health, this.healthPath);
  }

  recordFailure(nodeId, statusCode) {
    const h = this.health[nodeId] || { successes: 0, failures: 0, avgLatencyMs: 2500, cooldownUntil: 0 };
    h.failures += 1;
    const cds = this.config.cooldownsSeconds || {};
    let cdSec = cds.serverError || 60;
    if (statusCode === 429) cdSec = cds.rateLimit429 || 120;
    else if (statusCode === 402 || statusCode === 401 || statusCode === 403) cdSec = cds.quota402 || 3600;
    h.cooldownUntil = Date.now() + cdSec * 1000;
    this.health[nodeId] = h;
    saveHealthState(this.health, this.healthPath);
  }

  async callNode(node, systemPrompt, userPrompt) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), node.timeoutMs || 18000);
    const t0 = Date.now();

    try {
      if (node.protocol === 'gemini') {
        const url = `${node.baseUrl}/models/${encodeURIComponent(node.model)}:generateContent?key=${encodeURIComponent(node.apiKey)}`;
        const res = await this.fetchImpl(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
            generationConfig: { temperature: 0.1, responseMimeType: 'application/json' },
          }),
        });
        if (!res.ok) {
          const err = new Error(`HTTP ${res.status}`);
          err.status = res.status;
          throw err;
        }
        const json = await res.json();
        const text = json?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        const tokens = (json?.usageMetadata?.promptTokenCount || 0) + (json?.usageMetadata?.candidatesTokenCount || 0);
        return { text, tokens, latencyMs: Date.now() - t0 };
      }

      if (node.protocol === 'anthropic') {
        const res = await this.fetchImpl(`${node.baseUrl}/messages`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-api-key': node.apiKey,
            'anthropic-version': '2023-06-01',
          },
          signal: controller.signal,
          body: JSON.stringify({
            model: node.model,
            max_tokens: 700,
            temperature: 0.1,
            system: systemPrompt,
            messages: [{ role: 'user', content: userPrompt }],
          }),
        });
        if (!res.ok) {
          const err = new Error(`HTTP ${res.status}`);
          err.status = res.status;
          throw err;
        }
        const json = await res.json();
        const text = (json?.content || []).map((c) => c.text || '').join('\n');
        const tokens = (json?.usage?.input_tokens || 0) + (json?.usage?.output_tokens || 0);
        return { text, tokens, latencyMs: Date.now() - t0 };
      }

      // Default: OpenAI-compatible (OmniRoute, OpenRouter, Groq, Cerebras, Mistral, OpenAI)
      const headers = { 'Content-Type': 'application/json' };
      if (node.apiKey) headers.Authorization = `Bearer ${node.apiKey}`;
      if (node.id.startsWith('openrouter')) {
        headers['HTTP-Referer'] = 'https://portfoliobuilders.pages.dev';
        headers['X-Title'] = 'Portfolio Builder Similarity Engine';
      }

      const res = await this.fetchImpl(`${node.baseUrl}/chat/completions`, {
        method: 'POST',
        headers,
        signal: controller.signal,
        body: JSON.stringify({
          model: node.model,
          temperature: 0.1,
          max_tokens: 700,
          response_format: { type: 'json_object' },
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt },
          ],
        }),
      });
      if (!res.ok) {
        const err = new Error(`HTTP ${res.status}`);
        err.status = res.status;
        throw err;
      }
      const json = await res.json();
      const text = json?.choices?.[0]?.message?.content || '';
      const tokens = json?.usage?.total_tokens || 0;
      return { text, tokens, latencyMs: Date.now() - t0 };
    } finally {
      clearTimeout(timer);
    }
  }

  /**
   * Executes a JSON-mode completion across the adaptive fallback chain.
   * Automatically cascades from highest-ranked node to next healthy fallback.
   */
  async completeJson({ tier = 'fast', systemPrompt, userPrompt }) {
    let nodes = this.getConfiguredNodes(tier);
    if (nodes.length === 0 && tier === 'strong') {
      nodes = this.getConfiguredNodes('fast');
    }
    if (nodes.length === 0) {
      return { ok: false, reason: 'no_configured_providers', attempts: [] };
    }

    const attempts = [];
    for (const node of nodes) {
      try {
        const out = await this.callNode(node, systemPrompt, userPrompt);
        const jsonMatch = out.text.match(/\{[\s\S]*\}/);
        if (!jsonMatch) throw new Error('Non-JSON LLM response');
        const parsed = JSON.parse(jsonMatch[0]);
        this.recordSuccess(node.id, out.latencyMs);
        attempts.push({ nodeId: node.id, model: node.model, ok: true, latencyMs: out.latencyMs, tokens: out.tokens });
        return {
          ok: true,
          nodeId: node.id,
          model: node.model,
          tokens: out.tokens,
          latencyMs: out.latencyMs,
          data: parsed,
          attempts,
        };
      } catch (err) {
        const status = err.status || 500;
        this.recordFailure(node.id, status);
        attempts.push({ nodeId: node.id, model: node.model, ok: false, status, error: err.message });
      }
    }

    return { ok: false, reason: 'all_providers_failed', attempts };
  }
}

module.exports = { AdaptiveLLMRouter, loadRouterConfig, scoreNode };

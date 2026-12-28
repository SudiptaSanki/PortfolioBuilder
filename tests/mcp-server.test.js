const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { spawn } = require('node:child_process');

const repoRoot = path.resolve(__dirname, '..');

function runMcpSession(requests) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [path.join(repoRoot, 'mcp', 'server.js')], {
      cwd: repoRoot,
      stdio: ['pipe', 'pipe', 'pipe'],
    });

    const responses = [];
    let buffer = '';
    let stderr = '';

    child.stdout.on('data', (chunk) => {
      buffer += chunk.toString('utf8');
      const lines = buffer.split(/\r?\n/);
      buffer = lines.pop() || '';
      for (const line of lines) {
        if (!line.trim()) continue;
        try {
          responses.push(JSON.parse(line));
        } catch (err) {
          reject(new Error(`Invalid JSON on stdout: ${line} (${err.message})`));
        }
      }
    });

    child.stderr.on('data', (chunk) => {
      stderr += chunk.toString('utf8');
    });

    child.on('error', reject);
    child.on('close', (code) => {
      if (code !== 0 && code !== null) {
        reject(new Error(`MCP exited ${code}: ${stderr}`));
      } else {
        resolve({ responses, stderr });
      }
    });

    for (const req of requests) {
      child.stdin.write(`${JSON.stringify(req)}\n`);
    }
    child.stdin.end();
  });
}

describe('portfolio-builder MCP server', () => {
  it('completes initialize, tools/list, tools/call, resources, and prompts over stdio', async () => {
    const requests = [
      { jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2024-11-05' } },
      { jsonrpc: '2.0', method: 'notifications/initialized' },
      { jsonrpc: '2.0', id: 2, method: 'tools/list' },
      {
        jsonrpc: '2.0',
        id: 3,
        method: 'tools/call',
        params: { name: 'search_templates', arguments: { query: 'y2k gaming', limit: 5 } },
      },
      {
        jsonrpc: '2.0',
        id: 4,
        method: 'tools/call',
        params: { name: 'get_template_code', arguments: { templateId: 'algae-glow', maxCharsPerFile: 2000 } },
      },
      {
        jsonrpc: '2.0',
        id: 5,
        method: 'tools/call',
        params: { name: 'get_template_code', arguments: { path: '../package.json' } },
      },
      {
        jsonrpc: '2.0',
        id: 6,
        method: 'tools/call',
        params: { name: 'list_component_taxonomy', arguments: {} },
      },
      {
        jsonrpc: '2.0',
        id: 7,
        method: 'tools/call',
        params: { name: 'search_components', arguments: { query: 'shader', group: 'backgrounds' } },
      },
      {
        jsonrpc: '2.0',
        id: 8,
        method: 'tools/call',
        params: { name: 'recommend_portfolio_stack', arguments: { brief: 'backend developer dark terminal' } },
      },
      {
        jsonrpc: '2.0',
        id: 9,
        method: 'tools/call',
        params: { name: 'get_agent_kit_item', arguments: { slug: 'SKILL' } },
      },
      { jsonrpc: '2.0', id: 10, method: 'resources/list' },
      { jsonrpc: '2.0', id: 11, method: 'prompts/list' },
      { jsonrpc: '2.0', id: 12, method: 'prompts/get', params: { name: 'software-engineer' } },
    ];

    const { responses } = await runMcpSession(requests);
    const byId = new Map(responses.map((r) => [r.id, r]));

    assert.equal(byId.get(1).result.serverInfo.name, 'portfolio-builder-mcp');

    const tools = byId.get(2).result.tools;
    assert.equal(tools.length, 6);
    assert.deepEqual(
      tools.map((t) => t.name),
      [
        'search_templates',
        'get_template_code',
        'list_component_taxonomy',
        'search_components',
        'recommend_portfolio_stack',
        'get_agent_kit_item',
      ]
    );

    const searchPayload = JSON.parse(byId.get(3).result.content[0].text);
    assert.ok(searchPayload.totalMatched > 0, 'y2k gaming search should return matches');
    assert.ok(searchPayload.results.length > 0);

    const codePayload = JSON.parse(byId.get(4).result.content[0].text);
    assert.equal(codePayload.template.id, 'algae-glow');
    assert.ok(codePayload.files['template.json']);
    assert.ok(codePayload.files['index.html']);

    assert.ok(byId.get(5).error, 'path traversal outside templates/ must be rejected');

    const taxPayload = JSON.parse(byId.get(6).result.content[0].text);
    assert.equal(taxPayload.groups.length, 6);
    assert.ok(taxPayload.totals.pieces >= 7000);
    assert.ok(taxPayload.packs.length >= 20, `expected >= 20 component packs, got ${taxPayload.packs.length}`);

    const compSearchPayload = JSON.parse(byId.get(7).result.content[0].text);
    assert.ok(compSearchPayload.subcategories.some((s) => s.shelfCategory === 'Canvas & Shaders'));

    const recPayload = JSON.parse(byId.get(8).result.content[0].text);
    assert.ok(recPayload.recommendedTemplates.length > 0);
    assert.ok(recPayload.suggestedDesignSkill);
    assert.ok(recPayload.suggestedRecipe);

    const skillPayload = JSON.parse(byId.get(9).result.content[0].text);
    assert.ok(skillPayload.content.includes('Portfolio Builder Agent Skill'));

    assert.ok(byId.get(10).result.resources.length >= 19);
    assert.equal(byId.get(11).result.prompts.length, 6);
    assert.ok(byId.get(12).result.messages[0].content.text.includes('dark-precision'));
  });
});

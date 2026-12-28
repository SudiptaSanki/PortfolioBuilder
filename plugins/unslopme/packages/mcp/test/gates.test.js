/**
 * MCP: the `list_gates` tool and the `unslopme://rules/gates` resource.
 * The catalogue is a mirror of `packages/core/rules/gates.js`; this file fails
 * if the two drift on ids, thresholds or check ids.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { callTool, TOOLS, RULE_RESOURCES, resourceContent } from '../src/tools.js';
import { GATES, GATE_THRESHOLDS, gatesMarkdown, gateIds } from '../src/gates.js';
import * as core from '../../core/index.js';

test('the MCP gate catalogue mirrors the core catalogue', () => {
  assert.deepEqual(gateIds(), core.gateIds());
  assert.deepEqual(GATE_THRESHOLDS, core.GATE_THRESHOLDS);
  for (const [index, gate] of GATES.entries()) {
    const original = core.GATES[index];
    assert.deepEqual(gate.static, original.static, `${gate.id} static rules drifted`);
    assert.deepEqual(gate.runtime, original.runtime, `${gate.id} runtime checks drifted`);
    assert.equal(gate.threshold, original.threshold, `${gate.id} threshold drifted`);
  }
});

test('list_gates is registered with an id enum', () => {
  const tool = TOOLS.find((entry) => entry.name === 'list_gates');
  assert.ok(tool);
  assert.deepEqual(tool.inputSchema.properties.id.enum, gateIds());
  assert.ok(tool.description.includes('Hover-Delta'));
  assert.ok(tool.description.includes('Zero-CLS'));
});

test('list_gates returns all gates as Markdown by default', async () => {
  const result = await callTool('list_gates', {});
  assert.equal(result.isError, false);
  assert.match(result.content[0].text, /# UnslopMe gates/);
  assert.match(result.content[0].text, /Hover-Delta Gate/);
  assert.match(result.content[0].text, /Zero-CLS Streaming/);
  assert.equal(result.structuredContent.gates.length, 3);
  assert.match(result.content[0].text, /Radical Restraint/);
});

test('list_gates filters to one gate and returns JSON on request', async () => {
  const result = await callTool('list_gates', { id: 'hover-delta', format: 'json' });
  assert.equal(result.isError, false);
  assert.equal(result.structuredContent.gates.length, 1);
  assert.equal(result.structuredContent.gates[0].id, 'hover-delta');
});

test('list_gates rejects an unknown gate', async () => {
  const result = await callTool('list_gates', { id: 'nope' });
  assert.equal(result.isError, true);
  assert.match(result.content[0].text, /Unknown gate/);
});

test('the gates resource is listed and resolves', () => {
  assert.ok(RULE_RESOURCES.some((resource) => resource.uri === 'unslopme://rules/gates'));
  assert.equal(resourceContent('unslopme://rules/gates'), gatesMarkdown());
});

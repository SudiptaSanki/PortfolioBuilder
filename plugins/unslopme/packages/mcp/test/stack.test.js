/**
 * MCP: the `recommend_stack` tool, the `unslopme://skills/stack` resource, and
 * the mirror of the registry the standalone package ships.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { callTool, TOOLS, RULE_RESOURCES, resourceContent, DEBUG } from '../src/tools.js';
import { createProtocolHandler } from '../src/server.js';
import {
  STACK_CATEGORIES,
  STACK_SKILLS,
  listSkillLibraries,
  recommendStack,
  stackMarkdown
} from '../src/stack.js';
import * as core from '../../core/index.js';

test('the MCP registry mirrors the core registry', () => {
  assert.deepEqual(
    STACK_SKILLS.map((entry) => entry.id),
    core.STACK_SKILLS.map((entry) => entry.id),
    'ids drifted from packages/core/rules/stack-skills.js'
  );
  assert.deepEqual(
    STACK_CATEGORIES.map((entry) => entry.id),
    core.STACK_CATEGORIES.map((entry) => entry.id)
  );
  for (const [index, entry] of STACK_SKILLS.entries()) {
    const original = core.STACK_SKILLS[index];
    assert.equal(entry.url, original.url, `${entry.id} URL drifted`);
    assert.equal(entry.license, original.license, `${entry.id} licence drifted`);
    assert.equal(entry.install, original.install, `${entry.id} install drifted`);
    assert.equal(entry.summary, original.summary, `${entry.id} summary drifted`);
  }
  assert.deepEqual(recommendStack({ need: 'product hero with depth' }), core.recommendStack({ need: 'product hero with depth' }));
});

test('recommend_stack is registered with a schema an agent can follow', () => {
  const tool = TOOLS.find((entry) => entry.name === 'recommend_stack');
  assert.ok(tool, 'recommend_stack is not registered');
  assert.equal(tool.annotations.readOnlyHint, true);
  assert.match(tool.description, /licence|license/i);
  assert.ok(tool.inputSchema.properties.category);
  assert.deepEqual(tool.inputSchema.properties.category.enum, ['motion', 'ui', 'fonts', 'mockups', 'visuals', 'reference', 'all']);
  assert.ok(tool.inputSchema.properties.need);
  assert.ok(tool.inputSchema.properties.limit);
});

test('recommend_stack returns picks, reasons and practices as Markdown', async () => {
  const result = await callTool('recommend_stack', { category: 'ui', need: 'pricing section for a fintech', limit: 2 });
  assert.equal(result.isError, false);
  assert.match(result.content[0].text, /# Recommended stack — ui/);
  assert.match(result.content[0].text, /Why this one: matches "pricing"/);
  assert.match(result.content[0].text, /Practices that make it a stack/);
  const structured = result.structuredContent;
  assert.equal(structured.category, 'ui');
  assert.equal(structured.picks.length, 1);
  assert.ok(structured.picks[0].items.length <= 2);
  assert.ok(structured.picks[0].items[0].url.startsWith('https://'));
});

test('recommend_stack supports JSON output', async () => {
  const result = await callTool('recommend_stack', { category: 'fonts', format: 'json' });
  assert.equal(result.isError, false);
  assert.match(result.content[0].text, /^```json/);
  assert.equal(result.structuredContent.picks[0].items[0].id, 'fontshare');
});

test('recommend_stack survives bad input', async () => {
  const result = await callTool('recommend_stack', { category: 'nonsense', limit: -3 });
  assert.equal(result.isError, false);
  assert.equal(result.structuredContent.category, 'all');
  assert.equal(result.structuredContent.limit, 1);
});

test('the stack resource lists every entry and the practices', async () => {
  const resource = RULE_RESOURCES.find((entry) => entry.uri === 'unslopme://skills/stack');
  assert.ok(resource, 'the stack resource is not registered');
  assert.match(resource.title, /Non-slop stack/);
  const text = resourceContent('unslopme://skills/stack');
  assert.match(text, /^# The Non-Slop Stack/);
  for (const entry of STACK_SKILLS) assert.ok(text.includes(entry.name), `${entry.name} missing from the resource`);
  assert.match(text, /One motion engine per page/);
  assert.match(text, /Commons Clause/);
});

test('resources/read serves the stack resource over the protocol', async () => {
  const handler = createProtocolHandler();
  const response = await handler.handle({ jsonrpc: '2.0', id: 1, method: 'resources/read', params: { uri: 'unslopme://skills/stack' } });
  assert.equal(response.result.contents[0].mimeType, 'text/markdown');
  assert.match(response.result.contents[0].text, /The Non-Slop Stack/);
});

test('tools/list advertises the eighth tool over the protocol', async () => {
  const handler = createProtocolHandler();
  const response = await handler.handle({ jsonrpc: '2.0', id: 2, method: 'tools/list', params: {} });
  assert.equal(response.result.tools.length, 9);
  assert.ok(response.result.tools.some((tool) => tool.name === 'recommend_stack'));
});

test('DEBUG counts the stack entries', () => {
  assert.equal(DEBUG.stack, STACK_SKILLS.length);
  assert.ok(DEBUG.stack >= 40);
});

test('listSkillLibraries filters the mirror the same way as the core', () => {
  assert.deepEqual(
    listSkillLibraries({ category: 'visuals' }).map((entry) => entry.id),
    core.listSkillLibraries({ category: 'visuals' }).map((entry) => entry.id)
  );
  assert.match(stackMarkdown('reference'), /Refero/);
});

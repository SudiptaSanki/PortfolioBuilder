#!/usr/bin/env node
/**
 * unslopme-mcp — stdio entry point for the UnslopMe Model Context Protocol server.
 *
 *   unslopme-mcp                 start the server on stdin/stdout
 *   unslopme-mcp --discover      print supported versions and capabilities, then exit
 *   unslopme-mcp --list-tools    print the seven tool descriptors as JSON, then exit
 *   unslopme-mcp --version
 *   unslopme-mcp --help
 *
 * stdout carries protocol frames only. Diagnostics go to stderr, and only when
 * UNSLOPME_MCP_DEBUG=1 is set.
 */

import { SERVER_NAME, SERVER_INFO, PROTOCOL_VERSIONS, SERVER_CAPABILITIES, INSTRUCTIONS, runStdio } from '../src/server.js';
import { toolDescriptors, RULE_RESOURCES, PROMPTS } from '../src/tools.js';

const HELP = `${SERVER_NAME} ${SERVER_INFO.version}
UnslopMe MCP server — audit AI design slop inside any MCP client.

USAGE
  unslopme-mcp                 start the stdio server
  unslopme-mcp --discover      print versions, capabilities and instructions
  unslopme-mcp --list-tools    print tool descriptors as JSON
  unslopme-mcp --version
  unslopme-mcp --help

TOOLS
${toolDescriptors()
  .map((t) => `  ${t.name.padEnd(28)} ${t.title}`)
  .join('\n')}

RESOURCES
${RULE_RESOURCES.map((r) => `  ${r.uri}`).join('\n')}

PROMPTS
${PROMPTS.map((p) => `  ${p.name}`).join('\n')}

CLIENT SETUP
  Claude Desktop / Cursor:  { "mcpServers": { "unslopme": { "command": "npx", "args": ["-y", "@unslopme/mcp"] } } }
  VS Code:                  { "servers": { "unslopme": { "type": "stdio", "command": "npx", "args": ["-y", "@unslopme/mcp"] } } }

stdout is reserved for JSON-RPC. Set UNSLOPME_MCP_DEBUG=1 for stderr logging.
`;

async function main() {
  const argv = process.argv.slice(2);

  if (argv.includes('--help') || argv.includes('-h')) {
    process.stdout.write(HELP);
    return;
  }

  if (argv.includes('--version') || argv.includes('-v')) {
    process.stdout.write(`${SERVER_INFO.version}\n`);
    return;
  }

  if (argv.includes('--list-tools')) {
    process.stdout.write(
      `${JSON.stringify({ serverInfo: SERVER_INFO, capabilities: SERVER_CAPABILITIES, tools: toolDescriptors() }, null, 2)}\n`
    );
    return;
  }

  if (argv.includes('--discover')) {
    process.stdout.write(
      `${JSON.stringify(
        {
          serverInfo: SERVER_INFO,
          supportedVersions: PROTOCOL_VERSIONS,
          capabilities: SERVER_CAPABILITIES,
          instructions: INSTRUCTIONS,
          tools: toolDescriptors().map((t) => t.name),
          resources: RULE_RESOURCES.map((r) => r.uri),
          prompts: PROMPTS.map((p) => p.name)
        },
        null,
        2
      )}\n`
    );
    return;
  }

  const KNOWN = new Set(['--help', '-h', '--version', '-v', '--list-tools', '--discover']);
  const unknown = argv.filter((arg) => !KNOWN.has(arg));
  if (unknown.length) {
    process.stderr.write(`${SERVER_NAME}: unknown argument(s): ${unknown.join(' ')}\n\n${HELP}`);
    process.exitCode = 2;
    return;
  }

  if (process.stdin.isTTY) {
    process.stderr.write(`${SERVER_NAME}: no client attached. This is a stdio MCP server.\n\n${HELP}`);
    process.exitCode = 1;
    return;
  }

  const transport = runStdio();
  await transport.done;
}

main().catch((error) => {
  process.stderr.write(`${SERVER_NAME}: fatal: ${error && error.stack ? error.stack : error}\n`);
  process.exit(1);
});

#!/usr/bin/env node
/**
 * Installs agent-kit/SKILL.md into the user's AI agent skills directory and prints
 * ready-to-paste MCP server config JSON.
 *
 * Usage:
 *   node scripts/install-agent-kit.js [--target antigravity|claude|cursor|all] [--dry-run]
 */

const fs = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '..');
const skillSrc = path.join(repoRoot, 'agent-kit', 'SKILL.md');

function parseArgs(argv) {
  let target = 'antigravity';
  let dryRun = false;
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--dry-run') {
      dryRun = true;
    } else if (arg === '--target' && argv[i + 1]) {
      target = argv[++i].toLowerCase();
    } else if (arg.startsWith('--target=')) {
      target = arg.slice('--target='.length).toLowerCase();
    }
  }
  return { target, dryRun };
}

function main() {
  const { target, dryRun } = parseArgs(process.argv.slice(2));
  if (!fs.existsSync(skillSrc)) {
    console.error('agent-kit/SKILL.md not found.');
    process.exit(1);
  }

  const destMap = {
    antigravity: path.join(repoRoot, '.agents', 'skills', 'portfolio-builder', 'SKILL.md'),
    claude: path.join(repoRoot, '.claude', 'skills', 'portfolio-builder', 'SKILL.md'),
    cursor: path.join(repoRoot, '.cursor', 'skills', 'portfolio-builder', 'SKILL.md'),
  };

  const keys = target === 'all' ? Object.keys(destMap) : destMap[target] ? [target] : [];
  if (keys.length === 0) {
    console.error(`Unknown target '${target}'. Use: antigravity | claude | cursor | all`);
    process.exit(1);
  }

  for (const k of keys) {
    const dest = destMap[k];
    if (dryRun) {
      console.log(`[dry-run] Would copy SKILL.md -> ${path.relative(repoRoot, dest)}`);
    } else {
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.copyFileSync(skillSrc, dest);
      console.log(`Installed ${k} skill -> ${path.relative(repoRoot, dest)}`);
    }
  }

  const serverAbs = path.join(repoRoot, 'mcp', 'server.js').replace(/\\/g, '/');
  console.log('\nAdd this entry to your MCP client configuration:');
  console.log(
    JSON.stringify(
      {
        mcpServers: {
          'portfolio-builder': {
            command: 'node',
            args: [serverAbs],
          },
        },
      },
      null,
      2
    )
  );
}

main();

#!/usr/bin/env node
/**
 * Builds showcase/src/data/agent-kit.json from agent-kit/ markdown files
 * so the static Next.js /agent-kit/ documentation explorer serves live repository copy.
 */

const fs = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '..');
const agentKitRoot = path.join(repoRoot, 'agent-kit');
const outFile = path.join(repoRoot, 'showcase', 'src', 'data', 'agent-kit.json');

function extractTitle(content, fallback) {
  const m = content.match(/^#\s+(.+)$/m);
  return m ? m[1].trim() : fallback;
}

function extractSummary(content) {
  const lines = content
    .replace(/^---[\s\S]*?---\s*/m, '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#') && !l.startsWith('-') && !l.startsWith('```'));
  return lines[0] || '';
}

function readGroup(dirName) {
  const dir = path.join(agentKitRoot, dirName);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .sort()
    .map((fn) => {
      const content = fs.readFileSync(path.join(dir, fn), 'utf8').trim();
      const slug = fn.replace(/\.md$/i, '');
      return {
        slug,
        filename: fn,
        relPath: `agent-kit/${dirName}/${fn}`,
        title: extractTitle(content, slug),
        summary: extractSummary(content),
        content,
      };
    });
}

function main() {
  const skillPath = path.join(agentKitRoot, 'SKILL.md');
  const coreSkillContent = fs.existsSync(skillPath) ? fs.readFileSync(skillPath, 'utf8').trim() : '';

  const payload = {
    generatedAt: new Date().toISOString(),
    coreSkill: {
      slug: 'SKILL',
      relPath: 'agent-kit/SKILL.md',
      title: 'Portfolio Builder Agent Skill',
      content: coreSkillContent,
    },
    designSkills: readGroup('design-skills'),
    prompts: readGroup('prompts'),
    recipes: readGroup('recipes'),
  };

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
  console.log(
    `Built agent-kit.json: ${payload.designSkills.length} design skills, ${payload.prompts.length} prompts, ${payload.recipes.length} recipes.`
  );
}

main();

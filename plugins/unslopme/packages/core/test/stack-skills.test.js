/**
 * The Non-Slop Stack registry: integrity, filtering, recommendation, hints and
 * rendering. Nothing here needs the network; the facts in the registry were
 * checked when it was written, and these tests hold the shape and the promise.
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  STACK_CATEGORIES,
  STACK_PRACTICES,
  STACK_SKILLS,
  getStackCategory,
  getStackSkill,
  listSkillLibraries,
  recommendStack,
  stackCategoryIds,
  stackCounts,
  stackHintsFor,
  stackMarkdown,
  stackSkillIds,
  stackSummaryText,
} from '../rules/stack-skills.js';
import { formatRecommendation, formatStackMarkdown, formatStackTerminal } from '../format/stack.js';

const REQUIRED_FIELDS = ['id', 'name', 'category', 'kind', 'priority', 'summary', 'useWhen', 'url', 'license'];

describe('stack registry: shape', () => {
  it('has six shelves and a non-trivial registry', () => {
    assert.deepEqual(
      STACK_CATEGORIES.map((category) => category.id),
      ['motion', 'ui', 'fonts', 'mockups', 'visuals', 'reference'],
    );
    assert.ok(STACK_SKILLS.length >= 40, `expected at least 40 entries, got ${STACK_SKILLS.length}`);
    for (const category of STACK_CATEGORIES) {
      assert.ok(category.name.length > 3);
      assert.ok(category.blurb.length > 30);
      assert.ok(stackCounts()[category.id] > 0, `${category.id} needs at least one entry`);
    }
  });

  it('gives every entry the fields a reader needs to act', () => {
    for (const entry of STACK_SKILLS) {
      for (const field of REQUIRED_FIELDS) {
        assert.ok(entry[field] !== undefined && entry[field] !== null && String(entry[field]).length > 0, `${entry.id} is missing ${field}`);
      }
      assert.ok(String(entry.url).startsWith('https://'), `${entry.id} needs an https URL`);
      assert.ok(entry.summary.length >= 40, `${entry.id} summary is too thin`);
      assert.ok(entry.useWhen.length >= 20, `${entry.id} needs a use-when line`);
      assert.ok(STACK_CATEGORIES.some((category) => category.id === entry.category), `${entry.id} has an unknown category`);
      assert.ok(entry.priority > 0, `${entry.id} needs a positive priority`);
    }
  });

  it('keeps ids unique across shelves', () => {
    assert.equal(new Set(stackSkillIds()).size, STACK_SKILLS.length);
    assert.deepEqual(stackSkillIds(), stackSkillIds());
  });

  it('leaves no placeholder text in the registry', () => {
    const text = JSON.stringify(STACK_SKILLS);
    for (const placeholder of ['TODO', 'TBD', 'lorem ipsum', 'example.com', 'coming soon']) {
      assert.ok(!text.toLowerCase().includes(placeholder.toLowerCase()), `placeholder "${placeholder}" left in the registry`);
    }
  });

  it('has no empty repository field that pretends to be a repo', () => {
    for (const entry of STACK_SKILLS) {
      if (entry.repo === undefined) continue;
      assert.ok(entry.repo === null || entry.repo.startsWith('https://'), `${entry.id} repo must be null or https`);
    }
  });

  it('records the licences that change what a project may ship', () => {
    const reactBits = getStackSkill('react-bits');
    const animateUi = getStackSkill('animate-ui');
    assert.match(reactBits.license, /Commons Clause/);
    assert.match(animateUi.license, /Commons Clause/);
    const fontshare = getStackSkill('fontshare');
    assert.match(fontshare.license, /commercial/i);
    assert.match(fontshare.caveat, /redistributed/i);
    assert.match(getStackSkill('lottie-web').caveat, /kilobytes/i);
    assert.match(getStackSkill('lume').caveat, /alpha/i);
  });

  it('carries the visual and reference sources added in this release', () => {
    for (const id of [
      'ascii-magic',
      'gradient-lab',
      'animated-background',
      'isocons',
      'hugeicons',
      'jitter',
      'shotbase',
      'shotreel',
      'refero',
      'dialkit',
      'dotforge',
      'motionsites-skill',
    ]) {
      assert.ok(getStackSkill(id), `${id} is missing from the registry`);
    }
    assert.equal(getStackSkill('animated-background').url, 'https://backgrounds.supply/tools/animated-background');
    assert.match(getStackSkill('motionsites-skill').caveat, /MIT|licen[cs]e/i);
  });

  it('contains no workspace, client or personal references', () => {
    const text = JSON.stringify({ STACK_SKILLS, STACK_PRACTICES, STACK_CATEGORIES });
    for (const forbidden of [/\/workspace\//, /handoffs\//, /USER\.md/, /\bPickle\b/, /csb\.app/, /@muse/i, /\bMuse\b/]) {
      assert.ok(!forbidden.test(text), `registry contains ${forbidden}`);
    }
  });
});

describe('stack registry: lookup and filtering', () => {
  it('finds entries and shelves by id', () => {
    assert.equal(getStackSkill('motion').name, 'Motion');
    assert.equal(getStackSkill('nope'), null);
    assert.equal(getStackCategory('fonts').id, 'fonts');
    assert.equal(getStackCategory('nope'), null);
    assert.deepEqual(stackCategoryIds(), ['motion', 'ui', 'fonts', 'mockups', 'visuals', 'reference', 'all']);
  });

  it('filters by category, keeping shelf order and priority order', () => {
    const motion = listSkillLibraries({ category: 'motion' });
    assert.ok(motion.length >= 12);
    assert.ok(motion.every((entry) => entry.category === 'motion'));
    assert.equal(motion[0].id, 'motion');
    const mockups = listSkillLibraries({ category: 'mockups' }).map((entry) => entry.id);
    assert.deepEqual(mockups.slice(0, 2), ['shots', 'shipframe']);
  });

  it('all returns the whole registry', () => {
    assert.equal(listSkillLibraries({ category: 'all' }).length, STACK_SKILLS.length);
    assert.equal(listSkillLibraries().length, STACK_SKILLS.length);
  });

  it('filters by framework and by text', () => {
    const react = listSkillLibraries({ framework: 'react' });
    assert.ok(react.length >= 5);
    assert.ok(react.every((entry) => entry.frameworks.includes('react')));
    const python = listSkillLibraries({ query: 'python' });
    assert.deepEqual(python.map((entry) => entry.id), ['manim', 'lume'].filter((id) => python.some((entry) => entry.id === id)));
    assert.ok(python.some((entry) => entry.id === 'manim'));
    const gradients = listSkillLibraries({ query: 'gradient' });
    assert.ok(gradients.some((entry) => entry.id === 'gradient-lab'));
  });

  it('returns nothing for a query that matches nothing', () => {
    assert.deepEqual(listSkillLibraries({ query: 'zzzz-no-such-thing' }), []);
  });
});

describe('recommendStack', () => {
  it('is deterministic for the same context', () => {
    const a = recommendStack({ need: 'product hero with depth' });
    const b = recommendStack({ need: 'product hero with depth' });
    assert.deepEqual(a, b);
  });

  it('limits entries per shelf and clamps the limit', () => {
    const result = recommendStack({ limit: 2 });
    for (const group of result.picks) assert.ok(group.items.length <= 2);
    assert.equal(result.picks.length, 6);
    assert.equal(recommendStack({ limit: 99 }).limit, 8);
    assert.equal(recommendStack({ limit: 0 }).limit, 1);
  });

  it('draws from one shelf when a category is named', () => {
    const result = recommendStack({ category: 'mockups' });
    assert.equal(result.picks.length, 1);
    assert.equal(result.picks[0].category, 'mockups');
    assert.equal(result.picks[0].items[0].id, 'shots');
  });

  it('falls back to all shelves for an unknown category', () => {
    assert.equal(recommendStack({ category: 'nonsense' }).category, 'all');
  });

  it('explains why an entry was picked', () => {
    const result = recommendStack({ category: 'ui', need: 'pricing section', limit: 3 });
    const sections = result.picks[0].items.find((item) => item.id === 'oversight-sections');
    assert.ok(sections, 'the sections entry should rank for a pricing section brief');
    assert.match(sections.why, /pricing/);
  });

  it('prefers a framework the brief names', () => {
    const react = recommendStack({ category: 'motion', framework: 'react', limit: 3 });
    assert.equal(react.picks[0].items[0].id, 'motion');
    assert.match(react.picks[0].items[0].why, /react/);
  });

  it('always returns the practice list', () => {
    const result = recommendStack({ need: 'anything' });
    assert.equal(result.practices.length, STACK_PRACTICES.length);
    assert.ok(result.practices.some((practice) => practice.id === 'self-host-fonts'));
    assert.ok(result.total >= 40);
    assert.equal(result.note.includes('anything'), true);
  });
});

describe('stackHintsFor', () => {
  it('answers a missing reduced-motion guard with Motion', () => {
    const hints = stackHintsFor([{ id: 'reduced-motion' }]);
    assert.equal(hints[0].id, 'motion');
    assert.match(hints[0].why, /useReducedMotion|reducedMotion/);
  });

  it('answers a third-party font with Fontshare', () => {
    const hints = stackHintsFor([{ id: 'third-party-font-cdn' }]);
    assert.equal(hints[0].id, 'fontshare');
  });

  it('answers an empty hero slot with a real capture', () => {
    const hints = stackHintsFor([{ id: 'static-hero-no-depth' }]);
    assert.equal(hints[0].id, 'shots');
  });

  it('answers a template grid with a reference gallery', () => {
    const ids = stackHintsFor([{ id: 'uniform-card-grid' }]).map((hint) => hint.id);
    assert.ok(ids.includes('refero'));
  });

  it('never returns more than four hints, and never repeats one', () => {
    const hints = stackHintsFor([
      { id: 'reduced-motion' },
      { id: 'third-party-font-cdn' },
      { id: 'static-hero-no-depth' },
      { id: 'generic-placeholder-mockup' },
      { id: 'purple-indigo-gradient' },
      { id: 'uniform-card-grid' },
    ]);
    assert.ok(hints.length <= 4);
    assert.equal(new Set(hints.map((hint) => hint.id)).size, hints.length);
  });

  it('returns a starting pair when there is nothing to fix', () => {
    const hints = stackHintsFor([]);
    assert.deepEqual(hints.map((hint) => hint.id), ['shadcn-ui', 'motion']);
    assert.ok(hints.every((hint) => hint.url.startsWith('https://')));
  });
});

describe('stack rendering', () => {
  it('prints every entry with its licence and URL in terminal form', () => {
    const text = formatStackTerminal({ color: false });
    assert.match(text, /UNSLOPME STACK/);
    for (const entry of STACK_SKILLS) assert.ok(text.includes(entry.name), `${entry.name} missing from terminal output`);
    assert.match(text, /Commons Clause/);
    assert.match(text, /https:\/\/fontshare\.com/);
    assert.match(text, /PRACTICE/);
  });

  it('prints one shelf with --category', () => {
    const text = formatStackTerminal({ category: 'fonts', color: false });
    assert.match(text, /2 curated entries in fonts/);
    assert.ok(!text.includes('Mockup tool'));
    assert.throws(() => formatStackTerminal({ category: 'nope' }), /Unknown stack category/);
  });

  it('renders Markdown for a brief', () => {
    const markdown = formatStackMarkdown('motion');
    assert.match(markdown, /^# The Non-Slop Stack/);
    assert.match(markdown, /## Motion and dynamic UI/);
    assert.match(markdown, /- Licence: MIT/);
    assert.throws(() => formatStackMarkdown('nope'), /Unknown stack category/);
  });

  it('renders a recommendation with the reason for each pick', () => {
    const text = formatRecommendation(recommendStack({ category: 'ui', need: 'pricing section', limit: 2 }));
    assert.match(text, /# Recommended stack — ui/);
    assert.match(text, /Why this one: matches "pricing"/);
    assert.match(text, /Practices that make it a stack/);
  });

  it('builds a Markdown directory with every entry', () => {
    const markdown = stackMarkdown('all');
    assert.match(markdown, /# The Non-Slop Stack/);
    for (const entry of STACK_SKILLS) assert.ok(markdown.includes(`### ${entry.name}`), `${entry.name} missing from the directory`);
  });

  it('summarises the counts on one line', () => {
    assert.match(stackSummaryText(), /^17 motion/);
    assert.equal(stackSummaryText().split(' · ').length, 6);
  });
});

describe('stack registry: the 1.3.0 wave', () => {
  const NEW_IDS = [
    'html-in-canvas',
    'ns-ui',
    'easy-3dkit',
    'volt-ui',
    'depthui',
    'viberdy-ui',
    'affectui',
    'recordmee-design',
    'fontinlogo',
    'awesome-design-stack',
    'awesome-3d-ai-websites',
    'recent-design',
  ];

  it('adds the twelve inspected entries to reach 65', () => {
    assert.equal(STACK_SKILLS.length, 65);
    for (const id of NEW_IDS) assert.ok(getStackSkill(id), `${id} is missing from the registry`);
  });

  it('records the licence as it actually reads', () => {
    const byId = Object.fromEntries(STACK_SKILLS.map((entry) => [entry.id, entry]));
    assert.equal(byId['ns-ui'].license, 'MIT');
    assert.equal(byId['easy-3dkit'].license, 'MIT');
    assert.equal(byId['depthui'].license, 'MIT');
    assert.match(byId['viberdy-ui'].license, /Commons Clause/);
    assert.match(byId['volt-ui'].license, /no LICENSE file/);
    assert.match(byId['affectui'].license, /75 free items under MIT/);
    assert.match(byId['recordmee-design'].license, /402/);
    assert.match(byId['awesome-design-stack'].license, /CC0-1.0/);
    assert.match(byId['awesome-3d-ai-websites'].license, /MIT/);
    assert.match(byId['html-in-canvas'].license, /Apache-2.0/);
  });

  it('files each entry on the shelf where an agent would look for it', () => {
    const category = (id) => getStackSkill(id).category;
    assert.equal(category('html-in-canvas'), 'motion');
    for (const id of ['ns-ui', 'easy-3dkit', 'volt-ui', 'depthui', 'viberdy-ui', 'affectui', 'recordmee-design']) {
      assert.equal(category(id), 'ui', `${id} belongs on the ui shelf`);
    }
    assert.equal(category('fontinlogo'), 'fonts');
    for (const id of ['awesome-design-stack', 'awesome-3d-ai-websites', 'recent-design']) {
      assert.equal(category(id), 'reference', `${id} belongs on the reference shelf`);
    }
  });

  it('carries the two new practices', () => {
    assert.equal(STACK_PRACTICES.length, 8);
    const ids = STACK_PRACTICES.map((practice) => practice.id);
    assert.ok(ids.includes('hover-is-a-state'));
    assert.ok(ids.includes('reserve-the-stream'));
  });

  it('finds the new entries by search and recommendation', () => {
    assert.ok(listSkillLibraries({ query: 'playwright hover' }).some((entry) => entry.id === 'ns-ui'));
    assert.ok(listSkillLibraries({ query: 'streaming' }).some((entry) => entry.id === 'affectui'));
    const picks = recommendStack({ category: 'ui', need: 'agent chat streaming components', limit: 3 });
    assert.ok(picks.picks[0].items.some((item) => item.id === 'affectui'));
  });
});

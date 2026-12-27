import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  buildLineIndex,
  lineAt,
  lineText,
  excerpt,
  squish,
  countWords,
  splitSentences,
  splitParagraphs,
  stripHtmlTags,
  escapeRegExp,
  stableHash,
  slugify,
  truncate,
  humanizeId,
} from '../lib/text.js';
import {
  parseStylesheet,
  declarationsFor,
  splitValueList,
  parseFontFamily,
  extractFontFamilies,
  numericValue,
  toPixels,
  valueContains,
  stripUrls,
  BACKGROUND_PROPS,
} from '../lib/css.js';
import {
  tokenizeMarkup,
  parseAttributes,
  classTokensFrom,
  elementsWithClass,
  classFrequency,
  innerSource,
  innerText,
  extractHeadings,
  visibleText,
  findCards,
  uniformCardGroups,
  findHeroElement,
  elementsWithin,
  documentMeta,
} from '../lib/markup.js';
import { createFinding, scoreFindings, gradeFor, penaltyFor, compareFindings, summarizeFindings, DEFAULT_THRESHOLD } from '../lib/findings.js';

describe('text helpers', () => {
  it('indexes lines', () => {
    const text = 'one\ntwo\nthree';
    const starts = buildLineIndex(text);
    assert.deepEqual(starts, [0, 4, 8]);
    assert.equal(lineAt(starts, 0), 1);
    assert.equal(lineAt(starts, 5), 2);
    assert.equal(lineAt(starts, 9), 3);
    assert.equal(lineText(text, starts, 2), 'two');
  });

  it('clips excerpts with ellipses', () => {
    const text = 'a'.repeat(100) + 'needle' + 'b'.repeat(100);
    const value = excerpt(text, 100, 10);
    assert.match(value, /^\.\.\./);
    assert.match(value, /needle/);
    assert.match(value, /\.\.\.$/);
  });

  it('squishes whitespace', () => {
    assert.equal(squish('  a\n\t b  '), 'a b');
  });

  it('counts words', () => {
    assert.equal(countWords('Two words, and three.'), 4);
    assert.equal(countWords("it's a test"), 3);
    assert.equal(countWords(''), 0);
  });

  it('splits sentences with offsets', () => {
    const sentences = splitSentences('First one. Second one! Third?');
    assert.equal(sentences.length, 3);
    assert.equal(sentences[0].text, 'First one.');
    assert.ok(sentences[1].start > sentences[0].start);
  });

  it('splits paragraphs with line numbers', () => {
    const paragraphs = splitParagraphs('One\n\nTwo\n\nThree', buildLineIndex('One\n\nTwo\n\nThree'));
    assert.equal(paragraphs.length, 3);
    assert.equal(paragraphs[1].line, 3);
  });

  it('strips tags and entities', () => {
    assert.equal(stripHtmlTags('<p>Hello <strong>world</strong>&nbsp;now</p>'), 'Hello world now');
    assert.equal(stripHtmlTags('<script>alert(1)</script>Text'), 'Text');
  });

  it('escapes regular expressions', () => {
    const pattern = new RegExp(escapeRegExp('a.b*c'));
    assert.ok(pattern.test('a.b*c'));
    assert.equal(pattern.test('axbxc'), false);
  });

  it('hashes deterministically', () => {
    assert.equal(stableHash('unslopme'), stableHash('unslopme'));
    assert.notEqual(stableHash('a'), stableHash('b'));
  });

  it('slugifies display names', () => {
    assert.equal(slugify('Obsidian Teal'), 'obsidian-teal');
    assert.equal(slugify('  Héllo, Wörld! '), 'hello-world');
  });

  it('truncates on a word boundary', () => {
    const value = truncate('the quick brown fox jumps over the lazy dog', 20);
    assert.ok(value.length <= 21);
    assert.match(value, /…$/);
    assert.equal(truncate('short', 20), 'short');
  });

  it('humanises ids', () => {
    assert.equal(humanizeId('split-hero'), 'Split Hero');
  });
});

describe('CSS parsing', () => {
  const css = `
    /* comment with ; and { } */
    :root { --brand: #14b8a6; --space: 8px; }
    .hero, .banner {
      background: linear-gradient(90deg, #0ea5e9, #22d3ee);
      color: #ffffff;
      grid-template-columns: 1fr 1fr;
    }
    @media (max-width: 720px) {
      .hero { grid-template-columns: 1fr; }
    }
    @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(1turn); } }
    .data { background: url(data:image/svg+xml;base64,AAAA); content: "a;b"; }
  `;

  it('extracts declarations with selectors and lines', () => {
    const parsed = parseStylesheet(css);
    const background = parsed.declarations.find((declaration) => declaration.prop === 'background' && declaration.selector === '.hero, .banner');
    assert.ok(background);
    assert.ok(background.line > 1);
  });

  it('collects custom properties', () => {
    const parsed = parseStylesheet(css);
    assert.equal(parsed.customProperties['--brand'].value, '#14b8a6');
    assert.equal(parsed.customProperties['--space'].value, '8px');
  });

  it('handles nested at-rules', () => {
    const parsed = parseStylesheet(css);
    const media = parsed.declarations.filter((declaration) => declaration.atRule.includes('@media'));
    assert.ok(media.length >= 1);
  });

  it('records keyframes', () => {
    const parsed = parseStylesheet(css);
    assert.ok(parsed.animations.includes('spin'));
  });

  it('does not split data URIs or quoted semicolons', () => {
    const parsed = parseStylesheet(css);
    const data = parsed.declarations.find((declaration) => declaration.selector === '.data' && declaration.prop === 'background');
    assert.match(data.value, /data:image\/svg\+xml;base64/);
    const content = parsed.declarations.find((declaration) => declaration.prop === 'content');
    assert.equal(content.value, '"a;b"');
  });

  it('keeps !important', () => {
    const parsed = parseStylesheet('.x{color:#fff !important}');
    assert.equal(parsed.declarations[0].important, true);
    assert.equal(parsed.declarations[0].value, '#fff');
  });

  it('survives malformed CSS', () => {
    const parsed = parseStylesheet('.a{color:red;;; .b{ }} @media screen {');
    assert.ok(Array.isArray(parsed.declarations));
  });

  it('filters declarations by property', () => {
    const parsed = parseStylesheet(css);
    const colors = declarationsFor(parsed.declarations, ['color']);
    assert.ok(colors.length >= 1);
    const spacings = declarationsFor(parsed.declarations, /^grid/);
    assert.ok(spacings.length >= 1);
  });

  it('splits value lists at the top level', () => {
    assert.deepEqual(splitValueList('a, b, c'), ['a', 'b', 'c']);
    assert.deepEqual(splitValueList('linear-gradient(90deg, red, blue), url(x)'), ['linear-gradient(90deg, red, blue)', 'url(x)']);
  });

  it('parses font families', () => {
    assert.deepEqual(parseFontFamily('"Switzer", Arial, sans-serif'), ['Switzer', 'Arial', 'sans-serif']);
    const parsed = parseStylesheet('body{font-family:"PP Mori", sans-serif}.mono{font-family:monospace}');
    const families = extractFontFamilies(parsed.declarations);
    assert.ok(families.some((entry) => entry.family === 'PP Mori'));
    assert.ok(families.some((entry) => entry.family === 'monospace'));
  });

  it('reads numeric values and lengths', () => {
    assert.equal(numericValue('-0.04em'), -0.04);
    assert.equal(numericValue('normal'), null);
    assert.equal(toPixels('2rem'), 32);
    assert.equal(toPixels('12px'), 12);
    assert.equal(toPixels('50%'), 50);
    assert.equal(toPixels('wat'), null);
  });

  it('matches values and strips urls', () => {
    assert.equal(valueContains('linear-gradient(90deg)', ['gradient']), true);
    assert.equal(stripUrls('url(https://x/y.png)'), 'url()');
  });

  it('knows background properties', () => {
    for (const prop of ['background', 'background-color', '--bg', '--surface']) {
      assert.ok(BACKGROUND_PROPS.has(prop), prop);
    }
  });
});

describe('markup parsing', () => {
  const html = `<!doctype html>
  <!-- a comment -->
  <html><body>
    <header class="hero" id="top">
      <h1>Title <em>here</em></h1>
      <img src="a.png" alt="A">
    </header>
    <section class="cards">
      <article class="card"><img src="a.png" alt=""><h3>One</h3><p>First.</p></article>
      <article class="card"><img src="b.png" alt=""><h3>Two</h3><p>Second.</p></article>
      <article class="card"><img src="c.png" alt=""><h3>Three</h3><p>Third.</p></article>
    </section>
    <script>if (a < b) { document.write('<p>x</p>'); }</script>
    <style>.card{color:red}</style>
  </body></html>`;

  const tokenized = tokenizeMarkup(html);

  it('tokenizes elements and ignores comments', () => {
    const names = tokenized.elements.map((element) => element.name);
    assert.ok(names.includes('header'));
    assert.ok(names.includes('article'));
    assert.equal(tokenized.texts.some((node) => node.text.includes('a comment')), false);
  });

  it('records script and style blocks verbatim', () => {
    const script = tokenized.blocks.find((block) => block.name === 'script');
    assert.match(script.content, /document\.write/);
    const style = tokenized.blocks.find((block) => block.name === 'style');
    assert.equal(style.content, '.card{color:red}');
  });

  it('tracks element ranges', () => {
    const header = tokenized.elements.find((element) => element.name === 'header');
    assert.ok(header.end > header.start);
    assert.match(innerSource(html, header), /<h1>/);
  });

  it('parses attributes and classes', () => {
    const attrs = parseAttributes('class="a b" id="x" disabled data-n="2"');
    assert.equal(attrs.class, 'a b');
    assert.equal(attrs.id, 'x');
    assert.deepEqual(classTokensFrom(attrs), ['a', 'b']);
  });

  it('finds elements by class and counts them', () => {
    const cards = elementsWithClass(tokenized.elements, 'card');
    assert.equal(cards.length, 3);
    const counts = classFrequency(tokenized.elements);
    assert.equal(counts.get('card'), 3);
  });

  it('extracts headings with text', () => {
    const headings = extractHeadings(html, tokenized.elements);
    assert.equal(headings[0].level, 1);
    assert.match(headings[0].text, /Title/);
  });

  it('extracts visible text', () => {
    const visible = visibleText(html, tokenized);
    assert.match(visible.text, /Title/);
    assert.doesNotMatch(visible.text, /document\.write/);
  });

  it('finds cards with picture above heading', () => {
    const cards = findCards(html, tokenized.elements);
    assert.equal(cards.length, 3);
    assert.ok(cards.every((card) => card.imageBeforeHeading));
  });

  it('groups uniform cards', () => {
    const groups = uniformCardGroups(findCards(html, tokenized.elements));
    assert.equal(groups.length, 1);
    assert.equal(groups[0].cards.length, 3);
  });

  it('finds the hero element', () => {
    assert.equal(findHeroElement(tokenized.elements).name, 'header');
  });

  it('filters elements within an offset range', () => {
    const header = tokenized.elements.find((element) => element.name === 'header');
    const within = elementsWithin(tokenized.elements, header.start, header.end);
    assert.ok(within.some((element) => element.name === 'h1'));
    assert.equal(within.some((element) => element.name === 'article'), false);
  });

  it('reads document metadata', () => {
    const document = tokenizeMarkup('<head><title>Page title</title><meta name="description" content="Page description"></head>');
    const meta = documentMeta('<head><title>Page title</title><meta name="description" content="Page description"></head>', document.elements);
    assert.equal(meta.title, 'Page title');
    assert.equal(meta.description, 'Page description');
  });

  it('survives malformed markup', () => {
    const result = tokenizeMarkup('<div><p>Unclosed <span>text');
    assert.ok(result.elements.length >= 3);
  });

  it('handles text with a literal less-than', () => {
    const result = tokenizeMarkup('<p>5 < 6 and 7 > 6</p>');
    assert.ok(result.texts.some((node) => node.text.includes('5')));
  });

  it('inner text strips nested tags', () => {
    const heading = tokenized.elements.find((element) => element.name === 'h1');
    assert.equal(innerText(html, heading), 'Title here');
  });
});

describe('findings and scoring', () => {
  it('requires an id', () => {
    assert.throws(() => createFinding({}), /needs an id/);
  });

  it('normalises defaults', () => {
    const finding = createFinding({ id: 'x' });
    assert.equal(finding.severity, 'medium');
    assert.equal(finding.weight, 6);
    assert.equal(finding.count, 0);
    assert.ok(Array.isArray(finding.evidence));
  });

  it('caps evidence at eight entries', () => {
    const finding = createFinding({ id: 'x', evidence: Array.from({ length: 12 }, (_, line) => ({ line })) });
    assert.equal(finding.evidence.length, 8);
    assert.equal(finding.evidenceTruncated, true);
    assert.equal(finding.count, 12);
  });

  it('scales penalties with repeat hits', () => {
    assert.equal(penaltyFor({ weight: 10, count: 1 }), 6);
    assert.ok(penaltyFor({ weight: 10, count: 3 }) > penaltyFor({ weight: 10, count: 1 }));
    assert.equal(penaltyFor({ weight: 10, count: 100 }), 15);
  });

  it('grades bands', () => {
    assert.equal(gradeFor(100), 'A+');
    assert.equal(gradeFor(93), 'A');
    assert.equal(gradeFor(85), 'B');
    assert.equal(gradeFor(75), 'C');
    assert.equal(gradeFor(60), 'D');
    assert.equal(gradeFor(10), 'F');
  });

  it('scores an empty report as perfect', () => {
    const result = scoreFindings([]);
    assert.equal(result.score, 100);
    assert.equal(result.grade, 'A+');
    assert.equal(result.passed, true);
    assert.equal(result.threshold, DEFAULT_THRESHOLD);
    assert.equal(result.worst, null);
  });

  it('scores findings and respects thresholds', () => {
    const result = scoreFindings([createFinding({ id: 'high', severity: 'high', weight: 9, count: 1 })]);
    assert.equal(result.score, 95);
    assert.equal(result.passed, true);
    const strict = scoreFindings([createFinding({ id: 'high', severity: 'high', weight: 9, count: 1 })], { threshold: 99 });
    assert.equal(strict.passed, false);
  });

  it('never scores below zero', () => {
    const result = scoreFindings(
      Array.from({ length: 40 }, (_, index) => createFinding({ id: `f${index}`, severity: 'high', weight: 10, count: 10 })),
    );
    assert.equal(result.score, 0);
    assert.equal(result.grade, 'F');
  });

  it('sorts worst first deterministically', () => {
    const list = [
      createFinding({ id: 'b-low', severity: 'low', weight: 3 }),
      createFinding({ id: 'a-high', severity: 'high', weight: 9 }),
      createFinding({ id: 'c-high', severity: 'high', weight: 9 }),
    ].sort(compareFindings);
    assert.deepEqual(list.map((finding) => finding.id), ['a-high', 'c-high', 'b-low']);
  });

  it('summarises counts', () => {
    const summary = summarizeFindings([
      createFinding({ id: 'a', severity: 'high', category: 'color', source: 'design' }),
      createFinding({ id: 'b', severity: 'low', category: 'copy', source: 'copy' }),
    ]);
    assert.equal(summary.total, 2);
    assert.equal(summary.bySeverity.high, 1);
    assert.equal(summary.byCategory.color, 1);
    assert.equal(summary.bySource.copy, 1);
  });
});

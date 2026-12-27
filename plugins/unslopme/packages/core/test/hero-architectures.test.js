import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  HERO_ARCHITECTURES,
  getHeroArchitecture,
  heroIds,
  detectHeroArchitecture,
  suggestHero,
  listHeroArchitectures,
  heroStarter,
  renderHeroWithPalette,
} from '../rules/hero-architectures.js';
import { generatePalette } from '../rules/color-systems.js';

describe('hero architectures: catalogue', () => {
  it('ships eight architectures with unique ids', () => {
    assert.equal(HERO_ARCHITECTURES.length, 8);
    assert.equal(new Set(heroIds()).size, 8);
  });

  it('has unique names and a tagline for each', () => {
    assert.equal(new Set(HERO_ARCHITECTURES.map((hero) => hero.name)).size, 8);
    assert.ok(HERO_ARCHITECTURES.every((hero) => hero.tagline.length > 20));
  });

  it('every blueprint describes layout, tracks, zones, and notes', () => {
    for (const hero of HERO_ARCHITECTURES) {
      assert.ok(hero.blueprint.layout, `${hero.id} layout`);
      assert.ok(hero.blueprint.tracks.length >= 1, `${hero.id} tracks`);
      assert.ok(hero.blueprint.zones.length >= 2, `${hero.id} zones`);
      assert.ok(hero.blueprint.notes.length >= 2, `${hero.id} notes`);
    }
  });

  it('every starter ships HTML and CSS', () => {
    for (const hero of HERO_ARCHITECTURES) {
      assert.match(hero.html, /<section class="u-hero/, `${hero.id} html`);
      assert.match(hero.css, /\.u-hero/, `${hero.id} css`);
      assert.ok(hero.css.length > 500, `${hero.id} css too small`);
    }
  });

  it('none of the starters is a two-column split hero', () => {
    for (const hero of HERO_ARCHITECTURES) {
      assert.doesNotMatch(hero.css, /grid-template-columns:\s*1fr\s+1fr/, hero.id);
      assert.doesNotMatch(hero.html, /class="[^"]*(split|hero__media)/, hero.id);
    }
  });

  it('none of the starters uses a slop colour or font', () => {
    for (const hero of HERO_ARCHITECTURES) {
      assert.doesNotMatch(hero.css, /#000000/i, hero.id);
      assert.doesNotMatch(hero.css, /font-family:\s*["']?Inter/i, hero.id);
      assert.doesNotMatch(hero.css, /Space Grotesk/i, hero.id);
      assert.doesNotMatch(hero.css, /Instrument Serif/i, hero.id);
      assert.doesNotMatch(hero.css, /linear-gradient\([^)]*(#6366f1|#a855f7|#8b5cf6)/i, hero.id);
    }
  });

  it('any animated starter includes a reduced-motion guard', () => {
    for (const hero of HERO_ARCHITECTURES) {
      if (/animation:|transition:/.test(hero.css)) {
        assert.match(hero.css, /prefers-reduced-motion/, hero.id);
      }
    }
  });

  it('uses palette custom properties the palette generator emits', () => {
    for (const hero of HERO_ARCHITECTURES) {
      assert.match(hero.css, /--u-canvas:/, hero.id);
      assert.match(hero.css, /--u-accent:/, hero.id);
    }
  });
});

describe('hero architectures: lookup', () => {
  it('looks up by id', () => {
    assert.equal(getHeroArchitecture('bento-mosaic').id, 'bento-mosaic');
  });

  it('looks up by name', () => {
    assert.equal(getHeroArchitecture('Asymmetric bento mosaic').id, 'bento-mosaic');
  });

  it('looks up by zero-based index', () => {
    assert.equal(getHeroArchitecture(0).id, HERO_ARCHITECTURES[0].id);
    assert.equal(getHeroArchitecture(7).id, HERO_ARCHITECTURES[7].id);
    assert.equal(getHeroArchitecture(99), null);
  });

  it('returns null for unknown values', () => {
    assert.equal(getHeroArchitecture('nope'), null);
    assert.equal(heroStarter('nope'), null);
  });

  it('returns a starter without the detector signals', () => {
    const starter = heroStarter('floating-monolith');
    assert.equal(starter.id, 'floating-monolith');
    assert.ok(starter.html.length > 200);
    assert.equal('signals' in starter, false);
  });

  it('lists architectures without starter code', () => {
    const list = listHeroArchitectures();
    assert.equal(list.length, 8);
    assert.equal('html' in list[0], false);
    assert.ok(list[0].blueprint);
  });
});

describe('hero architectures: detection', () => {
  for (const hero of HERO_ARCHITECTURES) {
    it(`detects its own ${hero.id} starter`, () => {
      const detected = detectHeroArchitecture({ html: hero.html, css: hero.css });
      assert.equal(detected.id, hero.id);
      assert.ok(detected.confidence >= 0.5);
      assert.ok(detected.matches.length >= 2);
    });
  }

  it('returns null when nothing matches', () => {
    const detected = detectHeroArchitecture({ html: '<div><p>Just text</p></div>', css: 'p{color:#333}' });
    assert.equal(detected.id, null);
    assert.equal(detected.confidence, 0);
  });

  it('accepts a raw markup string', () => {
    const detected = detectHeroArchitecture(HERO_ARCHITECTURES[2].html);
    assert.equal(detected.id, 'bento-mosaic');
  });

  it('flags a two-column split hero as unrecognised', () => {
    const detected = detectHeroArchitecture({
      html: '<header class="hero"><div><h1>Title</h1></div><img src="x.png" alt=""></header>',
      css: '.hero{display:grid;grid-template-columns:1fr 1fr}',
    });
    assert.equal(detected.id, null);
  });

  it('reports up to three alternatives', () => {
    const detected = detectHeroArchitecture({ html: HERO_ARCHITECTURES[0].html, css: HERO_ARCHITECTURES[0].css });
    assert.ok(detected.alternatives.length <= 3);
    assert.ok(detected.alternatives.every((entry) => entry.id !== detected.id));
  });
});

describe('hero architectures: suggestion', () => {
  it('is deterministic for a seed', () => {
    assert.equal(suggestHero({ seed: 'harbor' }).id, suggestHero({ seed: 'harbor' }).id);
  });

  it('excludes requested ids', () => {
    const suggested = suggestHero({ seed: 'abc', exclude: ['bento-mosaic'] });
    assert.notEqual(suggested.id, 'bento-mosaic');
    assert.ok(heroIds().includes(suggested.id));
  });

  it('can reach every architecture across seeds', () => {
    const seen = new Set();
    for (let index = 0; index < 200; index += 1) seen.add(suggestHero({ seed: `seed-${index}` }).id);
    assert.equal(seen.size, 8);
  });

  it('renders a starter with palette overrides', () => {
    const palette = generatePalette({ harmony: 'triadic', seed: '#14B8A6' });
    const rendered = renderHeroWithPalette('bento-mosaic', palette);
    assert.match(rendered.css, /\.u-hero \{/);
    assert.match(rendered.css, /--u-canvas: #[0-9a-f]{6};/);
    assert.equal(rendered.palette, palette.id);
  });

  it('leaves a starter unchanged without a palette', () => {
    const starter = heroStarter('bento-mosaic');
    const rendered = renderHeroWithPalette('bento-mosaic', null);
    assert.equal(rendered.css, starter.css);
  });
});

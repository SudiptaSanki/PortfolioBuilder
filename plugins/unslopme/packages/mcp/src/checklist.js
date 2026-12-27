/**
 * Craft checklists — the things that are easy to forget and expensive to miss.
 *
 * Every item has a machine-checkable statement (`check`), how to verify it
 * (`how`) and the failure it prevents (`fail`). `getCraftChecklist('3d')`
 * returns one group; `'all'` returns every group.
 */

export const CHECKLIST_GROUPS = [
  {
    id: '2d',
    name: '2D craft',
    description: 'Type, spacing, colour roles, component states and real content.',
    items: [
      {
        id: 'type-scale',
        check: 'One modular type scale with at most five sizes in use',
        how: 'Count distinct `font-size` values in the built CSS for one page. Ratios around 1.25-1.4, not a new size per section.',
        fail: 'Eleven near-identical sizes that make the hierarchy unreadable.'
      },
      {
        id: 'line-length',
        check: 'Body measure between 52 and 78 characters',
        how: '`max-width: 68ch` on body copy; measure a rendered paragraph at 1440px and at 390px.',
        fail: 'Full-width paragraphs at 1440px that the eye cannot track back from.'
      },
      {
        id: 'spacing-rhythm',
        check: 'Spacing from one 4px or 8px scale, no arbitrary 13px gaps',
        how: 'Grep the CSS for margin/padding values and bucket them. Values should cluster on one scale.',
        fail: 'Vertical rhythm that drifts as sections are added.'
      },
      {
        id: 'colour-roles',
        check: '60-30-10 roles named in variables: canvas, surface, accent, ink, muted',
        how: 'Every colour in the CSS should reference a token. Raw hex outside the token block is a defect.',
        fail: 'A page where the accent colour is used for six unrelated jobs.'
      },
      {
        id: 'contrast',
        check: 'Body text at least 4.5:1, large text at least 3:1, on every surface it appears over',
        how: 'Measure ink and muted against canvas and surface, including over images and gradients.',
        fail: 'Grey-on-grey secondary copy that fails AA and disappears in sunlight.'
      },
      {
        id: 'focus-states',
        check: 'Visible focus ring on every interactive element, keyboard reachable in DOM order',
        how: 'Tab through the page from the URL bar and screenshot each stop. Ring must survive on dark and light surfaces.',
        fail: 'A styled button that clears `outline` and becomes invisible to keyboard users.'
      },
      {
        id: 'component-states',
        check: 'Rest, hover, active, focus, disabled and loading for every control',
        how: 'Exercise each state in the browser, including the disabled and pending states.',
        fail: 'A submit button that gives no feedback and gets clicked three times.'
      },
      {
        id: 'hover-delta',
        check: 'Every button, link and card changes a visible computed property on hover and on keyboard focus',
        how: 'Run the hover-delta gate: hover each control, then focus it, and diff transform, fill, colour, border, shadow, outline and underline against the resting state.',
        fail: 'Controls that look identical at rest and under the pointer, so nothing confirms they are alive.'
      },
      {
        id: 'empty-loading-error',
        check: 'Empty, loading and error states designed, not left to the framework',
        how: 'Force the API to return [], delay it by 3s, and return 500. Screenshot all three.',
        fail: 'A blank panel that looks like a rendering bug.'
      },
      {
        id: 'viewport-fit',
        check: 'No horizontal overflow at 1440x900, 390x844 and 844x390',
        how: '`document.documentElement.scrollWidth <= window.innerWidth` at each viewport; check landscape separately.',
        fail: 'A hero image or fixed-width container that adds 80px of sideways scroll on a phone.'
      },
      {
        id: 'real-content',
        check: 'Real copy, real names, real numbers; no lorem ipsum or placeholder logos',
        how: 'Grep for lorem, TBD, John Doe, Acme, Your Company. Then read the longest paragraph aloud.',
        fail: 'A layout tuned to placeholder text that collapses under the client’s own copy.'
      }
    ]
  },
  {
    id: '3d',
    name: '3D craft',
    description: 'Character realism, asset licensing, performance and graceful fallbacks.',
    items: [
      {
        id: 'character-realism',
        check: 'Characters are scanned humans, wool dolls or photographic subjects — never primitive geometric busts',
        how: 'Look at the render at hero size. If the character is assembled from spheres and cylinders, replace it.',
        fail: 'A cube-head mascot that makes an expensive product look like a game jam entry.'
      },
      {
        id: 'asset-licence',
        check: 'Every model, texture and HDR has a recorded licence that allows commercial use',
        how: 'Keep a manifest with source URL, licence and author for each asset; MIT, CC0 or purchased.',
        fail: 'A beautiful photogrammetry scan that has to be pulled after launch.'
      },
      {
        id: 'draw-calls',
        check: 'Draw calls under about 150 for a product scene, meshes merged where possible',
        how: 'Read `renderer.info.render.calls` after the first frame.',
        fail: 'A 900-draw-call scene that runs at 22fps on a mid-range laptop.'
      },
      {
        id: 'texture-memory',
        check: 'Textures sized to their on-screen use, compressed, and released on teardown',
        how: 'Cap at 2048px for fullscreen, 1024px for props. Check GPU memory in devtools.',
        fail: 'Eight 4K PNGs that eat 300MB of VRAM and crash mobile Safari.'
      },
      {
        id: 'disposal',
        check: 'Geometries, materials, textures, render targets and the renderer disposed on unmount',
        how: 'Call `dispose()` in the cleanup of the component that owns the scene, and drop the animation frame.',
        fail: 'Navigating back and forth five times leaves five live WebGL contexts.'
      },
      {
        id: 'device-pixel-ratio',
        check: 'Pixel ratio clamped to 2 (or 1.5 on mobile)',
        how: '`renderer.setPixelRatio(Math.min(devicePixelRatio, 2))`.',
        fail: 'A 3x retina phone rendering 3x the pixels for no visible gain.'
      },
      {
        id: 'fallback',
        check: 'Static poster or poster video shows before the scene loads and if WebGL is unavailable',
        how: 'Disable WebGL in the browser and reload. The hero must still look intentional.',
        fail: 'A black rectangle where the product should be on an old laptop.'
      },
      {
        id: 'loading-state',
        check: 'Progress is shown and the scene only starts when its assets are ready',
        how: 'Throttle to 3G, reload, and watch the first five seconds.',
        fail: 'A blank canvas for eight seconds with no indication anything is happening.'
      },
      {
        id: 'motion-safety',
        check: 'Camera drift and idle animation stop under `prefers-reduced-motion` and when off-screen',
        how: 'Emulate reduced motion and confirm the loop pauses; use IntersectionObserver to stop when hidden.',
        fail: 'A permanently auto-rotating object in the corner of every screen.'
      }
    ]
  },
  {
    id: 'audio',
    name: 'Web Audio',
    description: 'Opt-in sound, gesture rules, and persistent control.',
    items: [
      {
        id: 'opt-in',
        check: 'Sound is off by default and asks once, in-page, before playing',
        how: 'Reload with a clean profile. No sound should play and no modal should block the page.',
        fail: 'A soundtrack that starts on load and gets muted within two seconds.'
      },
      {
        id: 'gesture-start',
        check: 'Audio context created or resumed only after a user gesture',
        how: '`new AudioContext()` inside a click/keydown handler, or `await ctx.resume()` there.',
        fail: 'A silent page on iOS because the context was created without a gesture.'
      },
      {
        id: 'persistent-mute',
        check: 'Mute state persists across navigation and reloads',
        how: 'Toggle mute, navigate, return. The toggle must stay off (localStorage).',
        fail: 'Sound returning on every route change until the visitor gives up.'
      },
      {
        id: 'volume-discipline',
        check: 'Ambient bed peaking around -18 LUFS with no sudden transients',
        how: 'Measure with a loudness meter or by ear against a reference track at the same volume.',
        fail: 'A soundtrack louder than the phone call the visitor just took.'
      },
      {
        id: 'ducking',
        check: 'Voice or video ducks the ambient bed instead of competing with it',
        how: 'Play both simultaneously; the bed should drop 6-10dB.',
        fail: 'Two audio sources fighting and both becoming noise.'
      },
      {
        id: 'attribution',
        check: 'Music and sample licences recorded in the site credits',
        how: 'Add a credits page or footer line with track, author and licence.',
        fail: 'A licensed track discovered after launch with no paper trail.'
      }
    ]
  },
  {
    id: 'motion',
    name: 'Motion and accessibility',
    description: 'Reduced motion, durations, and controls the visitor can stop.',
    items: [
      {
        id: 'reduced-motion',
        check: '`prefers-reduced-motion: reduce` disables transforms, parallax and long transitions',
        how: 'Emulate the media feature and reload. Nothing should slide, parallax or autoplay.',
        fail: 'Vestibular discomfort for the visitors who explicitly asked for less motion.'
      },
      {
        id: 'durations',
        check: 'Transitions 120-240ms for UI, 400-700ms for reveals; nothing over 1s',
        how: 'Read the transition durations in devtools and count them.',
        fail: 'A 1.8s fade that makes the interface feel broken.'
      },
      {
        id: 'easing',
        check: 'Custom easing curves, not `linear` and not default `ease` everywhere',
        how: 'Use `cubic-bezier(.2,.7,.2,1)` for enters, `(.4,0,1,1)` for exits.',
        fail: 'Motion that feels mechanical because every element moves on the same curve.'
      },
      {
        id: 'pause-control',
        check: 'Any autoplaying loop longer than five seconds has a pause control',
        how: 'WCAG 2.2.2: provide pause/stop for moving content that continues past five seconds.',
        fail: 'An infinite marquee with no way to stop it.'
      },
      {
        id: 'scroll-performance',
        check: 'Scroll effects use `transform` and `opacity`, never layout properties',
        how: 'Record a performance trace while scrolling. Look for layout/paint spikes.',
        fail: 'A pinned section that drops to 18fps on a phone.'
      },
      {
        id: 'streaming-layout',
        check: 'Live and streamed containers reserve their space, so cumulative layout shift stays under 0.1',
        how: 'Run the zero-CLS gate on a cold load with the stream active. Read `PerformanceObserver` layout-shift entries and computed `min-height`, `aspect-ratio` or `contain-intrinsic-size` on each live region.',
        fail: 'A streamed answer that pushes the page down with every token.'
      },
      {
        id: 'canvas-reduced-motion',
        check: 'A canvas render loop stops within one frame when `prefers-reduced-motion: reduce` is set',
        how: 'Emulate reduced motion, count requestAnimationFrame callbacks over 600ms, and confirm fewer than 18 frames plus a static poster.',
        fail: 'A shader background that keeps animating for someone who asked it to stop.'
      },
      {
        id: 'input-modality',
        check: 'Hover-only interactions have keyboard and touch equivalents',
        how: 'Tab through the page and tap the same targets on a phone.',
        fail: 'A project preview that only appears on mouse hover.'
      }
    ]
  },
  {
    id: 'verify',
    name: 'Headless verification',
    description: 'What to check in a real browser before calling anything done.',
    items: [
      {
        id: 'three-viewports',
        check: 'Every page checked at 1440x900, 390x844 and 844x390',
        how: 'Run the verify harness per page per viewport. Landscape is where drawers and sticky bars break.',
        fail: 'A mobile menu that cannot be closed in landscape because the bar is offscreen.'
      },
      {
        id: 'console-clean',
        check: 'Zero console errors and zero uncaught page errors',
        how: 'Collect `console` events of type error plus `pageerror` for the whole session, including interactions.',
        fail: 'A hydration mismatch that logs on every scroll.'
      },
      {
        id: 'assets-resolve',
        check: 'Every image loads (`naturalWidth > 0`) and every inline SVG has content',
        how: 'Query all `img`, `source`, `video` and `svg` after load and after each interaction.',
        fail: 'A hero image that 404s only on the production path.'
      },
      {
        id: 'controls-work',
        check: 'Buttons, tabs, drawers, modals and sliders actually change state',
        how: 'Click each control, assert a visible state change, press Escape to close overlays.',
        fail: 'A hamburger that toggles a class but never moves the drawer.'
      },
      {
        id: 'screenshots',
        check: 'Screenshots captured per viewport and reviewed, not just saved',
        how: 'Capture desktop, mobile and landscape PNGs and look at them before shipping.',
        fail: 'A layout that passes every assertion and still looks clipped.'
      }
    ]
  }
];

export const CHECKLIST_IDS = CHECKLIST_GROUPS.map((g) => g.id);

const normaliseArea = (area) => {
  const key = String(area || 'all').toLowerCase();
  if (key === 'all' || key === 'full') return CHECKLIST_GROUPS;
  const found = CHECKLIST_GROUPS.find((g) => g.id === key);
  if (!found) throw new Error(`Unknown checklist area "${area}". Known: all, ${CHECKLIST_IDS.join(', ')}`);
  return [found];
};

/**
 * @param {string} [area]  'all' | '2d' | '3d' | 'audio' | 'motion' | 'verify'
 * @param {'json'|'markdown'} [format]  (default 'json')
 */
export function getCraftChecklist(area = 'all', format = 'json') {
  const groups = normaliseArea(area);
  const total = groups.reduce((sum, g) => sum + g.items.length, 0);
  if (format === 'markdown') {
    return { area: area === 'full' ? 'all' : area, total, markdown: checklistMarkdown(groups) };
  }
  return {
    area: area === 'full' ? 'all' : area,
    total,
    groups: groups.map((g) => ({ id: g.id, name: g.name, description: g.description, items: g.items }))
  };
}

export function checklistMarkdown(groups = CHECKLIST_GROUPS) {
  const out = [];
  for (const group of groups) {
    out.push(`## ${group.name}`, '', group.description, '');
    for (const item of group.items) {
      out.push(`- [ ] **${item.check}**`);
      out.push(`  - how: ${item.how}`);
      out.push(`  - prevents: ${item.fail}`);
    }
    out.push('');
  }
  return out.join('\n').trim();
}

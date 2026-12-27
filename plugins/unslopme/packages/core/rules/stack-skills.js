/**
 * The Non-Slop Stack: a curated registry of motion engines, component
 * libraries, fonts, mockup tools, background and icon sources, and reference
 * galleries that a generated interface needs before it can look intentional.
 *
 * Two rules govern this list:
 *
 *  1. Every entry names where it comes from. A tool without a URL is a rumour.
 *  2. The licence is recorded as it actually reads, not as it is usually
 *     retold. React Bits and Animate UI are MIT *with a Commons Clause*, so a
 *     team may build products with them but may not resell the components
 *     themselves. Fontshare is free for commercial use, but a closed-source
 *     family may not be redistributed inside a template — each user downloads
 *     their own copy. Both facts change what a project may ship.
 *
 * Package names, versions and licences were checked against the npm registry,
 * PyPI and each repository on 2026-12-15. Where a listing is still a beta or an
 * alpha, the entry says so, because pinning matters more than a pretty version
 * number.
 *
 * The module is dependency-free on purpose: `packages/mcp/src/stack.js` is a
 * mirror of this file, and `packages/mcp/test/stack.test.js` fails if the two
 * drift apart.
 */

/** The six shelves. `id` is what the CLI and the API take. */
export const STACK_CATEGORIES = [
  {
    id: 'motion',
    name: 'Motion and dynamic UI',
    blurb: 'Engines and tools that make a page move with intent: springs, timelines, scroll, canvas and video.',
  },
  {
    id: 'ui',
    name: 'UI sections and component libraries',
    blurb: 'Components and sections you copy into the project, with the licence each one arrives under.',
  },
  {
    id: 'fonts',
    name: 'Typefaces',
    blurb: 'Where to get a face worth setting, and how to serve it without shipping a visitor’s IP to a third party.',
  },
  {
    id: 'mockups',
    name: 'Mockups and product shots',
    blurb: 'Frames, screenshots and looping product video, so a hero shows the product instead of a grey box.',
  },
  {
    id: 'visuals',
    name: 'Backgrounds, icons and imagery',
    blurb: 'Gradients, dither, ASCII, isometric icons, illustration and art-directed imagery.',
  },
  {
    id: 'reference',
    name: 'Reference and inspiration',
    blurb: 'Searchable galleries of real interfaces, so the layout comes from evidence rather than memory.',
  },
];

/** The editorial discipline that makes the list work as a stack, not a tab bar. */
export const STACK_PRACTICES = [
  {
    id: 'one-motion-engine',
    title: 'One motion engine per page',
    detail:
      'Pick a single engine (Motion, GSAP, Anime or a canvas library) and let CSS handle the rest. Two engines on one page means two loops, two cleanup paths and a doubled bundle.',
  },
  {
    id: 'motion-reduced',
    title: 'Every entrance has a still frame',
    detail:
      'Gate decorative motion behind `prefers-reduced-motion: no-preference`. In JavaScript use `useReducedMotion()` or `matchMedia("(prefers-reduced-motion: reduce)")` and render the final state directly.',
  },
  {
    id: 'one-animated-library',
    title: 'One animated component library, read its licence',
    detail:
      'shadcn/ui plus one animated library is the working pair. React Bits and Animate UI ship MIT with a Commons Clause: fine inside a product, not fine to resell as a component pack.',
  },
  {
    id: 'self-host-fonts',
    title: 'Self-host the typeface',
    detail:
      'Download the WOFF2, subset it, serve it from your own domain with `font-display: swap`. A third-party font CDN sends every visitor’s IP to someone else before the page paints.',
  },
  {
    id: 'real-product-shots',
    title: 'Frame a real screenshot, not a drawn browser',
    detail:
      'A div with three dots and a gradient is not a product shot. Put a real capture in a device or browser frame, and keep the frame’s shadow and radius consistent across the page.',
  },
  {
    id: 'depth-from-layers',
    title: 'Depth comes from layers',
    detail:
      'Real photography across three or four depth planes, plus one cut-out foreground element, reads as 3D. A single flat hero illustration at 40% opacity reads as a template.',
  },
  {
    id: 'hover-is-a-state',
    title: 'A resting control is half a control',
    detail:
      'Every button, link and card changes on hover and on keyboard focus: a transform, a shift in fill, an underline, a shadow. A control that looks identical at rest and under the pointer reads as an image of a control. Test it: hover each one and compare computed styles, do not trust the presence of a `:hover` rule.',
  },
  {
    id: 'reserve-the-stream',
    title: 'Reserve the space before the text arrives',
    detail:
      'A streamed answer, a live feed or a result list that grows after paint shifts everything below it. Give the container a `min-height`, `aspect-ratio` or `contain-intrinsic-size`, and keep the growing region out of the reading column. Cumulative layout shift stays under 0.1.',
  },
];

/**
 * The registry. Ordered by editorial priority inside each category: entry 1 is
 * the first thing to reach for, not the newest thing on the list.
 */
export const STACK_SKILLS = [
  /* ---------------------------------------------------------------- motion */
  {
    id: 'motion',
    name: 'Motion',
    category: 'motion',
    kind: 'engine',
    priority: 1,
    summary: 'Spring physics, layout animation, gestures and scroll-linked values for React and plain JavaScript.',
    useWhen: 'A React page needs motion that follows a value: drag, a layout change, or a panel that tracks the scroll.',
    install: 'npm i motion',
    url: 'https://motion.dev',
    repo: 'https://github.com/motiondivision/motion',
    license: 'MIT',
    frameworks: ['react', 'vanilla'],
    tags: ['spring', 'gesture', 'layout', 'scroll', 'timeline', 'framer-motion', 'react'],
  },
  {
    id: 'anime',
    name: 'Anime.js',
    category: 'motion',
    kind: 'engine',
    priority: 2,
    summary: 'A small timeline engine for CSS properties, SVG attributes and DOM targets, with staggering built in.',
    useWhen: 'You want a precise sequence or a stagger across many elements without a framework.',
    install: 'npm i animejs',
    url: 'https://animejs.com',
    repo: 'https://github.com/juliangarnier/anime',
    license: 'MIT',
    frameworks: ['vanilla', 'vue', 'svelte'],
    tags: ['timeline', 'stagger', 'svg', 'css', 'vanilla'],
  },
  {
    id: 'lottie-web',
    name: 'Lottie Web',
    category: 'motion',
    kind: 'engine',
    priority: 3,
    summary: 'Plays After Effects animations exported as JSON, on SVG, canvas or HTML renderers.',
    useWhen: 'A designer hands you an exported vector animation and you need it to play in the browser at any size.',
    install: 'npm i lottie-web',
    url: 'https://airbnb.io/lottie/',
    repo: 'https://github.com/airbnb/lottie-web',
    license: 'MIT',
    frameworks: ['vanilla', 'react', 'vue'],
    tags: ['vector', 'after-effects', 'json', 'illustration', 'animation'],
    caveat: 'The JSON is often hundreds of kilobytes. Load it on intent or when the section intersects, and stop the loop when the tab is hidden.',
  },
  {
    id: 'motion-canvas',
    name: 'Motion Canvas',
    category: 'motion',
    kind: 'engine',
    priority: 4,
    summary: 'Programmatic animation with a live timeline editor, aimed at explainers and technical video.',
    useWhen: 'You are producing a diagram-led explainer or a launch video and want the frames in code.',
    install: 'npm i @motion-canvas/core',
    url: 'https://motioncanvas.io',
    repo: 'https://github.com/motion-canvas/motion-canvas',
    license: 'MIT',
    frameworks: ['node'],
    tags: ['video', 'explainer', 'timeline', 'diagram', 'render'],
  },
  {
    id: 'remotion-skills',
    name: 'Remotion agent skills',
    category: 'motion',
    kind: 'skill',
    priority: 5,
    summary: 'Agent skills for Remotion, the React video renderer: compositions, timing and render commands an assistant can follow.',
    useWhen: 'A coding agent has to produce a real video file from React, not a CSS animation that only exists on screen.',
    install: null,
    url: 'https://github.com/remotion-dev/skills',
    repo: 'https://github.com/remotion-dev/skills',
    license: 'No licence file in the repository — read the terms before redistributing',
    frameworks: ['react'],
    tags: ['video', 'agent-skill', 'render', 'react', 'composition'],
    caveat: 'Remotion the renderer has its own company licence. The skills repository is separate from that licence, so check both before a commercial render.',
  },
  {
    id: 'two',
    name: 'Two.js',
    category: 'motion',
    kind: 'library',
    priority: 6,
    summary: 'A renderer-agnostic 2D drawing API: one scene, drawn to SVG, canvas or WebGL.',
    useWhen: 'You need vector shapes that can switch renderer, or a generated diagram rather than a raster image.',
    install: 'npm i two.js',
    url: 'https://two.js.org',
    repo: 'https://github.com/jonobr1/two.js',
    license: 'MIT',
    frameworks: ['vanilla'],
    tags: ['svg', 'canvas', 'webgl', 'drawing', 'shapes', 'generative'],
  },
  {
    id: 'konva',
    name: 'Konva',
    category: 'motion',
    kind: 'library',
    priority: 7,
    summary: 'A canvas scene graph for interactive 2D: design editors, whiteboards, diagrams and draggable objects.',
    useWhen: 'The page needs objects a person can select, drag and resize on a canvas.',
    install: 'npm i konva',
    url: 'https://konvajs.org',
    repo: 'https://github.com/konvajs/konva',
    license: 'MIT',
    frameworks: ['vanilla', 'react'],
    tags: ['canvas', 'editor', 'drag', 'whiteboard', 'diagram', 'scene-graph'],
    caveat: 'A canvas is one element to a screen reader. Pair it with a text list of the same content and keyboard controls.',
  },
  {
    id: 'lume',
    name: 'Lume',
    category: 'motion',
    kind: 'library',
    priority: 8,
    summary: 'GPU-powered 3D HTML: `<lume-box>`, `<lume-plane>` and lit materials as real DOM elements.',
    useWhen: 'You want depth and lighting in the document flow without a full Three.js scene manager.',
    install: 'npm i lume',
    url: 'https://lume.io',
    repo: 'https://github.com/lume/lume',
    license: 'MIT',
    frameworks: ['vanilla'],
    tags: ['3d', 'webgl', 'html-elements', 'lighting', 'depth'],
    caveat: 'Published on the 0.3 alpha line. Pin an exact version, and ship a static poster frame for reduced-motion visitors.',
  },
  {
    id: 'manim',
    name: 'Manim',
    category: 'motion',
    kind: 'engine',
    priority: 9,
    summary: 'The Python framework for mathematical animation, with camera work, transforms and LaTeX typesetting.',
    useWhen: 'The subject is a proof, a curve or a transformation, and the motion has to be mathematically exact.',
    install: 'pip install manim',
    url: 'https://www.manim.community',
    repo: 'https://github.com/ManimCommunity/manim',
    license: 'MIT',
    frameworks: ['python'],
    tags: ['math', 'latex', 'explainer', 'video', 'python', 'science'],
  },
  {
    id: 'ola',
    name: 'Ola',
    category: 'motion',
    kind: 'library',
    priority: 10,
    summary: 'A tiny interpolator that smooths numbers in real time, without a full animation engine.',
    useWhen: 'A custom loop needs a value to catch up smoothly: a cursor, a gauge, a parallax offset.',
    install: 'npm i ola',
    url: 'https://github.com/franciscop/ola',
    repo: 'https://github.com/franciscop/ola',
    license: 'MIT',
    frameworks: ['vanilla'],
    tags: ['interpolation', 'smooth', 'numbers', 'lightweight', 'parallax'],
  },
  {
    id: 'shifty',
    name: 'Shifty',
    category: 'motion',
    kind: 'engine',
    priority: 11,
    summary: 'A small TypeScript tweening engine with precise timing control, built for custom render loops.',
    useWhen: 'You already own the render loop and only need timing tokens and easing curves.',
    install: 'npm i shifty',
    url: 'https://github.com/jeremyckahn/shifty',
    repo: 'https://github.com/jeremyckahn/shifty',
    license: 'MIT',
    frameworks: ['vanilla'],
    tags: ['tween', 'easing', 'timing', 'typescript', 'lightweight'],
  },
  {
    id: 'tweenjs',
    name: 'TweenJS',
    category: 'motion',
    kind: 'engine',
    priority: 12,
    summary: 'The CreateJS tweening and timeline library, the usual companion to canvas and SVG sequences.',
    useWhen: 'You are building a sprite or timeline sequence on canvas and want the CreateJS pipeline.',
    install: 'npm i @createjs/tweenjs',
    url: 'https://www.createjs.com/tweenjs',
    repo: 'https://github.com/CreateJS/TweenJS',
    license: 'MIT',
    frameworks: ['vanilla'],
    tags: ['tween', 'timeline', 'createjs', 'canvas', 'sprite'],
    caveat: 'The scoped package is on 2.0.0-beta while 1.x is the stable line. Pin whichever you test.',
  },
  {
    id: 'gifenc',
    name: 'Gifenc',
    category: 'motion',
    kind: 'library',
    priority: 13,
    summary: 'A fast GIF encoder for the browser and Node, for turning a canvas sequence into a shareable file.',
    useWhen: 'A canvas animation has to leave the page as a GIF for a README, a social post or a chat reply.',
    install: 'npm i gifenc',
    url: 'https://github.com/mattdesl/gifenc',
    repo: 'https://github.com/mattdesl/gifenc',
    license: 'MIT',
    frameworks: ['vanilla', 'node'],
    tags: ['gif', 'encoder', 'canvas', 'export', 'palette'],
  },
  {
    id: 'html-in-canvas',
    name: 'HTML-in-Canvas demos',
    category: 'motion',
    kind: 'demos',
    priority: 17,
    summary: 'Google Chrome Labs demos that draw DOM into a canvas and back: Liquid DOM, PageFlip, Spirit Portals, 3D objects inside prose and Underglass, on WebGPU where available.',
    useWhen: 'The effect needs real HTML type and layout inside a 3D or shader scene, and a screenshot of the technique is not enough.',
    install: null,
    url: 'https://github.com/GoogleChromeLabs/css-web-ui-demos/blob/main/html-in-canvas/awesome-html-in-canvas.md',
    repo: 'https://github.com/GoogleChromeLabs/css-web-ui-demos',
    license: 'Apache-2.0 for the repository; each linked demo stays with its own author and licence',
    frameworks: ['vanilla', 'webgpu', 'chrome'],
    tags: ['html-in-canvas', 'webgpu', 'dom', 'shader', 'experimental', 'chrome'],
    caveat: 'These are experiments on Chrome-only APIs. Treat them as a technique reference, ship a still or video fallback, and check each demo’s own licence before copying code.',
  },
  {
    id: 'jitter',
    name: 'Jitter',
    category: 'motion',
    kind: 'tool',
    priority: 14,
    summary: 'A browser motion-design tool: animate layers on a timeline and export video or Lottie without After Effects.',
    useWhen: 'A short product animation is needed and nobody on the team opens a desktop motion app.',
    install: null,
    url: 'https://jitter.video',
    repo: null,
    license: 'Hosted product — free tier, paid plans',
    frameworks: [],
    tags: ['motion-design', 'video', 'lottie', 'timeline', 'export'],
  },
  {
    id: 'dialkit',
    name: 'DialKit',
    category: 'motion',
    kind: 'tool',
    priority: 15,
    summary: 'Live controls for React, Solid, Svelte, Vue, Lit and plain JavaScript: tune motion, layout, colour and timing in the running page.',
    useWhen: 'You are dialling in spring stiffness or a colour ramp by feel and want the values in the page, not in a rebuild.',
    install: null,
    url: 'https://dialkit.dev',
    repo: null,
    license: 'Hosted product — check the current plan',
    frameworks: ['react', 'vue', 'svelte', 'solid', 'lit', 'vanilla'],
    tags: ['tuning', 'controls', 'spring', 'timing', 'debug'],
  },
  {
    id: 'motionsites-skill',
    name: 'MotionSites Claude skill',
    category: 'motion',
    kind: 'skill',
    priority: 16,
    summary: 'A free agent skill for building luxury, cinematic landing pages: scroll choreography, section rhythm and motion references.',
    useWhen: 'An agent is briefed on a high-end marketing page and needs a motion structure, not a component list.',
    install: null,
    url: 'https://github.com/Motionsites-AI/claude-skill',
    repo: 'https://github.com/Motionsites-AI/claude-skill',
    license: 'MIT for the instructions, references and scripts; the examples/ and media/ folders are excluded',
    frameworks: ['claude'],
    tags: ['agent-skill', 'cinematic', 'luxury', 'scroll', 'landing-page'],
    caveat: 'The example sites and media are outside the MIT grant, so build your own scenes from the instructions rather than copying the demos.',
  },

  /* -------------------------------------------------------------------- ui */
  {
    id: 'shadcn-ui',
    name: 'shadcn/ui',
    category: 'ui',
    kind: 'components',
    priority: 1,
    summary: 'Accessible components copied into your repository, built on Radix primitives and Tailwind.',
    useWhen: 'You need a dialog, a select, a table or a form control that behaves correctly and can be edited in place.',
    install: 'npx shadcn@latest init',
    url: 'https://ui.shadcn.com',
    repo: 'https://github.com/shadcn-ui/ui',
    license: 'MIT',
    frameworks: ['react', 'next', 'vite'],
    tags: ['components', 'radix', 'tailwind', 'accessible', 'form', 'dialog'],
  },
  {
    id: 'cult-ui',
    name: 'Cult UI',
    category: 'ui',
    kind: 'components',
    priority: 2,
    summary: '150+ free shadcn/ui components with animation, texture and layout primitives the base set leaves out.',
    useWhen: 'The page needs a distinctive section: a texture card, a dock, a marquee, a drawer with character.',
    install: null,
    url: 'https://cult-ui.com',
    repo: 'https://github.com/nolly-studio/cult-ui',
    license: 'MIT',
    frameworks: ['react', 'next'],
    tags: ['components', 'shadcn', 'animated', 'sections', 'tailwind'],
    caveat: 'Installed through the shadcn registry, so the code lands in your repo and you own its upkeep.',
  },
  {
    id: 'magic-ui',
    name: 'Magic UI',
    category: 'ui',
    kind: 'components',
    priority: 3,
    summary: 'Animated components for design engineers: marquees, beams, bento grids, particle effects, all copy-paste.',
    useWhen: 'A landing page needs one animated moment and you want it as editable source, not a dependency.',
    install: null,
    url: 'https://magicui.design',
    repo: 'https://github.com/magicuidesign/magicui',
    license: 'MIT',
    frameworks: ['react', 'next'],
    tags: ['components', 'animated', 'bento', 'marquee', 'landing-page'],
  },
  {
    id: 'animate-ui',
    name: 'Animate UI',
    category: 'ui',
    kind: 'components',
    priority: 4,
    summary: 'A fully animated open-source component distribution built with React, TypeScript, Tailwind, Motion and shadcn/ui.',
    useWhen: 'The components have to move as part of their behaviour, and you want the motion in the source you own.',
    install: null,
    url: 'https://animate-ui.com',
    repo: 'https://github.com/imskyleen/animate-ui',
    license: 'MIT with a Commons Clause: use inside products, do not resell the components themselves',
    frameworks: ['react', 'next'],
    tags: ['components', 'animated', 'shadcn', 'motion', 'tailwind'],
    caveat: 'Copied components still need a reduced-motion path. Read each primitive before it lands on a client page.',
  },
  {
    id: 'react-bits',
    name: 'React Bits',
    category: 'ui',
    kind: 'components',
    priority: 5,
    summary: 'A large open-source catalogue of animated React components and text effects, with live previews and source.',
    useWhen: 'You want one specific effect — a text reveal, a card hover, a background — and a clean starting implementation.',
    install: null,
    url: 'https://reactbits.dev',
    repo: 'https://github.com/DavidHDev/react-bits',
    license: 'MIT with a Commons Clause: use inside products, do not resell the components themselves',
    frameworks: ['react', 'next'],
    tags: ['components', 'animated', 'text-effects', 'hover', 'background'],
    caveat: 'The Commons Clause is the part teams miss: the components may power a product, they may not be the product.',
  },
  {
    id: '21st-dev',
    name: '21st.dev',
    category: 'ui',
    kind: 'components',
    priority: 6,
    summary: 'A registry of hand-built React and Tailwind components, templates and shadcn themes, previewable and installable from a command.',
    useWhen: 'You need a component in a specific style and want to compare several real implementations first.',
    install: null,
    url: 'https://21st.dev',
    repo: null,
    license: 'Mixed: each component carries its own licence, and some are paid',
    frameworks: ['react', 'next'],
    tags: ['components', 'registry', 'templates', 'themes', 'shadcn'],
    caveat: 'Community submissions are not licence-uniform. Check the component’s own terms before it goes into a product.',
  },
  {
    id: 'oversight-templates',
    name: 'Oversight Supply templates',
    category: 'ui',
    kind: 'templates',
    priority: 7,
    summary: 'Website templates that open in Webflow or Framer, download as HTML/CSS, or copy straight into an agent.',
    useWhen: 'You need a finished page structure to adapt, and the design has to survive being edited by a client.',
    install: null,
    url: 'https://supply.madebyoversight.com/?collection=all',
    repo: null,
    license: 'Paid product with free samples',
    frameworks: ['webflow', 'framer', 'html', 'claude'],
    tags: ['templates', 'webflow', 'framer', 'html', 'landing-page', 'sections'],
  },
  {
    id: 'oversight-sections',
    name: 'Oversight Supply sections',
    category: 'ui',
    kind: 'sections',
    priority: 8,
    summary: '70+ interactive web sections that paste into a page: pricing, proof, process, feature bands.',
    useWhen: 'One band of the page is weak and a proven structure beats inventing a new one.',
    install: null,
    url: 'https://supply.madebyoversight.com/sections',
    repo: null,
    license: 'Paid product with free samples',
    frameworks: ['webflow', 'framer', 'html', 'claude'],
    tags: ['sections', 'pricing', 'proof', 'process', 'interactive'],
  },
  {
    id: 'oversight-components',
    name: 'Oversight Supply components',
    category: 'ui',
    kind: 'components',
    priority: 9,
    summary: '300 React components built for agent-assisted builds, with the markup kept plain enough to edit.',
    useWhen: 'A React page needs a component with the edge cases already handled.',
    install: null,
    url: 'https://supply.madebyoversight.com/components',
    repo: null,
    license: 'Paid product with free samples',
    frameworks: ['react', 'claude'],
    tags: ['components', 'react', 'agent', 'html'],
  },
  {
    id: 'recordmee-sections-3d',
    name: 'Recordmee 3D sections',
    category: 'ui',
    kind: 'sections',
    priority: 10,
    summary: '3D website sections that move, published as recreatable designs with the prompt and attribution attached.',
    useWhen: 'A section has to carry real depth — a rotating product, a layered scene — and you want a reference build.',
    install: null,
    url: 'https://recordmee.com/sections/3d',
    repo: null,
    license: 'Creator-attributed: check each section before reuse',
    frameworks: ['react', 'vanilla'],
    tags: ['3d', 'sections', 'webgl', 'scroll', 'product'],
  },
  {
    id: 'lounchpad',
    name: 'Lounchpad',
    category: 'ui',
    kind: 'design-system',
    priority: 11,
    summary: 'Pick a design, get the matching prompt or DESIGN.md: 300+ design systems, 1,200+ prompts and 120+ agent skills.',
    useWhen: 'You need the design language written down as instructions before an agent starts building.',
    install: null,
    url: 'https://lounchpad.com',
    repo: null,
    license: 'Hosted product — check the current plan',
    frameworks: ['claude', 'codex', 'cursor'],
    tags: ['design-system', 'prompts', 'design-md', 'agent-skill', 'reference'],
  },
  {
    id: 'toolcraft',
    name: 'Toolcraft',
    category: 'ui',
    kind: 'kit',
    priority: 12,
    summary: 'An open-source starter kit and UI library for building your own design apps with AI.',
    useWhen: 'The product is itself a design tool: canvas, layers, inspector panels, export.',
    install: null,
    url: 'https://toolcraft.sh',
    repo: null,
    license: 'Open source — confirm the repository licence before shipping',
    frameworks: ['react'],
    tags: ['design-app', 'starter-kit', 'ui', 'canvas', 'open-source'],
  },
  {
    id: 'readymag',
    name: 'Readymag',
    category: 'ui',
    kind: 'builder',
    priority: 13,
    summary: 'A browser design tool for editorial websites: grids, type control and page-by-page composition.',
    useWhen: 'An editorial or portfolio site needs art direction beyond a template, with the page still publishable in a day.',
    install: null,
    url: 'https://readymag.com',
    repo: null,
    license: 'Hosted product — paid plans',
    frameworks: [],
    tags: ['editorial', 'builder', 'portfolio', 'publishing', 'type'],
  },

  {
    id: 'ns-ui',
    name: 'ns-ui',
    category: 'ui',
    kind: 'components',
    priority: 14,
    summary: '542 shadcn-compatible React components installed by URL: 416 restrained core pieces and 126 loud showcase pieces, on Tailwind v4 and Motion, with React Three Fiber where depth is needed.',
    useWhen: 'You need a component whose interaction is the point, and you want the hover state proven rather than assumed.',
    install: 'npx shadcn add https://design.helpmarq.com/r/<name>.json',
    url: 'https://design.helpmarq.com',
    repo: 'https://github.com/nikolas-sapa/ns-ui',
    license: 'MIT',
    frameworks: ['react', 'next', 'tailwind'],
    tags: ['components', 'shadcn', 'registry', 'hover', 'motion', 'three', 'playwright'],
    caveat: 'Every component is gated by a Playwright suite that fails a component whose hover looks identical to its resting state. Copy that test with the component, not just the source.',
  },
  {
    id: 'easy-3dkit',
    name: 'easy-3dkit',
    category: 'ui',
    kind: 'components',
    priority: 15,
    summary: '50+ interactive 3D effects for React in six families, built on three.js, React Three Fiber and GSAP, with a live gallery, editable controls and copy-paste snippets.',
    useWhen: 'A section needs a real 3D surface, particle field or post-processed scene without hand-assembling a renderer.',
    install: 'npm i easy-3dkit three @react-three/fiber @react-three/drei gsap',
    url: 'https://3d-kit.netlify.app',
    repo: 'https://github.com/Agrim-Sigdel/easy-3dkit',
    license: 'MIT',
    frameworks: ['react', 'three', 'gsap'],
    tags: ['3d', 'react', 'three', 'r3f', 'gsap', 'shaders', 'post-processing', 'gallery'],
    caveat: 'The 3D stack is a peer dependency, so install one copy of three and R3F. Ship a poster frame and stop the loop under reduced motion.',
  },
  {
    id: 'volt-ui',
    name: 'Volt UI',
    category: 'ui',
    kind: 'components',
    priority: 16,
    summary: '100+ animated React components across text, buttons, cards, cursors, loaders and backgrounds, on Framer Motion, GSAP and Three.js, published as an npm package.',
    useWhen: 'You want one catalogued effect with real variants — sixteen text animations, ten button behaviours — instead of inventing the motion.',
    install: 'npm i @volt-ui/react',
    url: 'https://volt-ui-two.vercel.app',
    repo: 'https://github.com/Mahmoud-ctrl/volt-ui',
    license: 'MIT per the repository README badge; no LICENSE file is present in the repository, so confirm before redistributing',
    frameworks: ['react', 'next'],
    tags: ['components', 'animated', 'text', 'buttons', 'cards', 'cursors', 'loaders', 'background'],
    caveat: 'The repository ships no licence file. The README badge says MIT and the npm package states a licence, but a redistribution audit needs the file itself.',
  },
  {
    id: 'depthui',
    name: 'Depth UI',
    category: 'ui',
    kind: 'components',
    priority: 17,
    summary: 'Copy-paste 3D React components built on plain CSS perspective and translateZ, with Framer Motion for pointer response and no WebGL or Three.js anywhere.',
    useWhen: 'A card stack or a cover flow needs depth on a low-powered phone, and a WebGL scene would cost more than the effect is worth.',
    install: null,
    url: 'https://depthui.vercel.app',
    repo: 'https://github.com/depthui/depthui',
    license: 'MIT',
    frameworks: ['react', 'tailwind'],
    tags: ['3d', 'css', 'components', 'copy-paste', 'no-webgl', 'motion', 'cards'],
    caveat: 'CSS 3D still costs paint on large surfaces. Keep the perspective on small cards, and give reduced-motion visitors the flat state.',
  },
  {
    id: 'viberdy-ui',
    name: 'viberdy-dev/ui',
    category: 'ui',
    kind: 'components',
    priority: 18,
    summary: '181 animated React components across 18 design styles — Dither and ASCII, Spatial 3D, Liquid Chrome, Kinetic Type, Broken Grid — installed one at a time through the shadcn CLI.',
    useWhen: 'The page has to commit to one strong style, and you want the components of that style to already agree with each other.',
    install: 'npx shadcn@latest add viberdy-dev/ui/<component>',
    url: 'https://viberdy.dev',
    repo: 'https://github.com/viberdy-dev/ui',
    license: 'MIT with a Commons Clause: use in personal, commercial and client work, do not resell the components as a library',
    frameworks: ['react', 'next', 'tailwind'],
    tags: ['components', 'animated', 'styles', 'dither', 'ascii', 'kinetic-type', 'liquid-chrome', 'spatial-3d'],
    caveat: '168 files need nothing beyond React; the rest import Framer Motion. Read the export name in each file, which can differ from the file name.',
  },
  {
    id: 'affectui',
    name: 'affectUI',
    category: 'ui',
    kind: 'components',
    priority: 19,
    summary: 'Agent-ready React UI for AI products: 313 single-file components, screens and blocks, 75 free under MIT and 238 in a one-time-purchase Pro tier, each with its styles inline and reduced motion built in.',
    useWhen: 'The product is an AI interface — chat, agent runs, approvals, tool calls, context windows — and the components should be finished rather than assembled.',
    install: 'npx shadcn@latest add https://www.affectui.com/r/<name>.json',
    url: 'https://www.affectui.com',
    repo: null,
    license: '75 free items under MIT; 238 Pro items require a one-time purchase and an access key',
    frameworks: ['react', 'next'],
    tags: ['components', 'ai', 'chat', 'agents', 'streaming', 'shadcn', 'mit', 'pro'],
    caveat: 'Pro items answer 401 without the buyer’s access key. Its streaming guide is the reference for zero-CLS answers: stable container, reserved space, actions in place.',
  },
  {
    id: 'recordmee-design',
    name: 'Recordmee Design',
    category: 'ui',
    kind: 'design-system',
    priority: 20,
    summary: 'Premium prompts and design notes for building 3D websites, from the studio behind the Recordmee section gallery.',
    useWhen: 'You want a written art direction for a 3D site to hand an agent, rather than a gallery to copy by eye.',
    install: null,
    url: 'https://design.recordmee.com',
    repo: null,
    license: 'Paid subscription: the site answers HTTP 402 without a plan (checked 2026-12-16)',
    frameworks: ['claude', 'cursor'],
    tags: ['design-system', 'prompts', '3d', 'agent', 'paid', 'art-direction'],
    caveat: 'Paywalled, so no licence or prompt text could be verified from outside. Budget for it, or use the free section gallery as the reference.',
  },

  /* ----------------------------------------------------------------- fonts */
  {
    id: 'fontshare',
    name: 'Fontshare',
    category: 'fonts',
    kind: 'fonts',
    priority: 1,
    summary: 'Free, commercial-grade typefaces from the Indian Type Foundry, in WOFF2, with an OFL set and a closed-source set.',
    useWhen: 'You need a face that is not Inter, Instrument Serif or Satoshi, and it has to be free to ship commercially.',
    install: null,
    url: 'https://fontshare.com',
    repo: null,
    license: 'Free for personal and commercial use: SIL OFL for open-source families, ITF Free Font License for closed-source families',
    frameworks: [],
    tags: ['fonts', 'woff2', 'self-host', 'ofl', 'typeface', 'free'],
    caveat: 'Self-hosting is allowed and recommended. A closed-source family may not be redistributed, so a downloadable template must not bundle the WOFF2: each user downloads it from Fontshare.',
  },

  {
    id: 'fontinlogo',
    name: 'Font In Logo',
    category: 'fonts',
    kind: 'tool',
    priority: 2,
    summary: 'A lookup of the typefaces used in famous brand, film, game and title logos, with the face named and a specimen to compare against.',
    useWhen: 'A brand is being built or rebuilt and you need to know what a remembered wordmark actually uses before proposing a face.',
    install: null,
    url: 'https://www.fontinlogo.com',
    repo: null,
    license: 'Hosted free reference — the fonts themselves are commercial and are not distributed',
    frameworks: [],
    tags: ['fonts', 'logo', 'brand', 'identification', 'reference', 'typeface'],
    caveat: 'Naming a face is not a licence to use it. A commercial display face still has to be bought for the brand that ships it.',
  },

  /* --------------------------------------------------------------- mockups */
  {
    id: 'shots',
    name: 'Shots',
    category: 'mockups',
    kind: 'mockup',
    priority: 1,
    summary: 'A free browser mockup tool: screenshots into iPhone, Android, MacBook and browser frames, plus animated mockups.',
    useWhen: 'The product needs to be shown inside a real device frame with a shadow that matches the page.',
    install: null,
    url: 'https://shots.so',
    repo: null,
    license: 'Free to use in the browser',
    frameworks: [],
    tags: ['mockup', 'device-frame', 'browser-frame', 'screenshot', 'promo-video'],
  },
  {
    id: 'shipframe',
    name: 'Shipframe',
    category: 'mockups',
    kind: 'mockup',
    priority: 2,
    summary: 'An App Store and Google Play screenshot generator that exports every required size from one layout.',
    useWhen: 'A mobile app needs store screenshots and you would rather not resize five images by hand.',
    install: null,
    url: 'https://getshipframe.com',
    repo: null,
    license: 'Free to try, $19 once',
    frameworks: [],
    tags: ['app-store', 'play-store', 'screenshots', 'mobile', 'export'],
  },
  {
    id: 'shotbase',
    name: 'Shotbase',
    category: 'mockups',
    kind: 'tool',
    priority: 3,
    summary: 'A macOS screen-capture workspace: capture, edit, organise and share screenshots and recordings in one flow.',
    useWhen: 'You are collecting real screenshots of your own product all day and the desktop folder has stopped working.',
    install: null,
    url: 'https://shotbase.com',
    repo: null,
    license: 'macOS app — check the current plan',
    frameworks: [],
    tags: ['screenshot', 'recording', 'macos', 'capture', 'organise'],
  },
  {
    id: 'shotreel',
    name: 'Shotreel',
    category: 'mockups',
    kind: 'video',
    priority: 4,
    summary: 'Turns images and short clips into looping showcase videos in the browser, with device and text templates.',
    useWhen: 'A product page wants a small looping demo video and there is no editor in the pipeline.',
    install: null,
    url: 'https://shotreel.app',
    repo: null,
    license: 'Free account: 20 templates at up to 720p, no watermark',
    frameworks: [],
    tags: ['video', 'loop', 'showcase', 'product', 'export'],
  },
  {
    id: 'premotio',
    name: 'premotio',
    category: 'mockups',
    kind: 'video',
    priority: 5,
    summary: 'Turns a finished design into polished motion with presets, then exports a looping video.',
    useWhen: 'A static hero should move for a launch page, and the motion has to come from the existing design.',
    install: null,
    url: 'https://premotio.com',
    repo: null,
    license: 'Hosted product — check the current plan',
    frameworks: [],
    tags: ['motion', 'video', 'hero', 'loop', 'design-to-motion'],
  },

  /* --------------------------------------------------------------- visuals */
  {
    id: 'backgrounds-supply',
    name: 'backgrounds.supply',
    category: 'visuals',
    kind: 'backgrounds',
    priority: 1,
    summary: 'A background toolkit and library: gradients, animated backgrounds, grain, halftone, patterns, wallpapers.',
    useWhen: 'A section needs a real background system rather than one flat fill or a CSS blob.',
    install: null,
    url: 'https://backgrounds.supply',
    repo: null,
    license: 'Hosted product: free tools and freebies, paid collections. Check the licence agreement for each asset',
    frameworks: [],
    tags: ['backgrounds', 'gradients', 'patterns', 'grain', 'wallpapers'],
  },
  {
    id: 'gradient-lab',
    name: 'Gradient Lab',
    category: 'visuals',
    kind: 'backgrounds',
    priority: 2,
    summary: 'A gradient playground inside backgrounds.supply: build the ramp, then export it.',
    useWhen: 'The page needs one gradient that is deliberate, and the CSS you have is two stops of muddy grey.',
    install: null,
    url: 'https://backgrounds.supply/gradient-lab',
    repo: null,
    license: 'Free tool inside backgrounds.supply',
    frameworks: [],
    tags: ['gradient', 'colour', 'export', 'css', 'background'],
  },
  {
    id: 'animated-background',
    name: 'Animated Background generator',
    category: 'visuals',
    kind: 'backgrounds',
    priority: 3,
    summary: 'Generates moving backgrounds — aura, galaxy, pattern, grain — for a hero or an empty state.',
    useWhen: 'A hero needs depth behind the type, and a static image would look pasted on.',
    install: null,
    url: 'https://backgrounds.supply/tools/animated-background',
    repo: null,
    license: 'Free tool inside backgrounds.supply',
    frameworks: [],
    tags: ['animated', 'background', 'aura', 'galaxy', 'hero'],
    caveat: 'An animated background is decoration: pause it off-screen, and replace it with a still frame under reduced motion.',
  },
  {
    id: 'backgrounds-freebies',
    name: 'backgrounds.supply freebies',
    category: 'visuals',
    kind: 'backgrounds',
    priority: 4,
    summary: 'Free background packs and generators collected in one place.',
    useWhen: 'The budget is zero and the page still needs a textured surface.',
    install: null,
    url: 'https://backgrounds.supply/freebies',
    repo: null,
    license: 'Free downloads: read each asset’s terms',
    frameworks: [],
    tags: ['free', 'background', 'texture', 'pattern', 'pack'],
  },
  {
    id: 'ascii-magic',
    name: 'ASCII Magic',
    category: 'visuals',
    kind: 'animation',
    priority: 5,
    summary: '734 animated ASCII art pieces in 24 categories, embeddable with one tag, playable in a terminal, exportable as GIF.',
    useWhen: 'The design language is terminal, brutalist or Y2K, and a real animated glyph field beats a fake one.',
    install: null,
    url: 'https://ascii-magic.com/ascii',
    repo: null,
    license: 'Hosted library — check the terms per piece',
    frameworks: ['vanilla'],
    tags: ['ascii', 'terminal', 'animation', 'y2k', 'brutalist', 'gif'],
  },
  {
    id: 'dotforge',
    name: 'DotForge',
    category: 'visuals',
    kind: 'backgrounds',
    priority: 6,
    summary: 'A real-time dither animation builder with 50+ effects, post-processing and presets.',
    useWhen: 'The page wants a dithered, printed or retro-computing surface that is more than a noise overlay.',
    install: null,
    url: 'https://dotforge.vercel.app',
    repo: null,
    license: 'Free web tool — check the terms',
    frameworks: [],
    tags: ['dither', 'animation', 'retro', 'grain', 'background', 'export'],
  },
  {
    id: 'isocons',
    name: 'Isocons',
    category: 'visuals',
    kind: 'icons',
    priority: 7,
    summary: '1,000+ crafted isometric SVG icons with a direction and edge style you choose before download.',
    useWhen: 'A feature grid needs dimension and the line icons are already on every other page.',
    install: null,
    url: 'https://isocons.app',
    repo: null,
    license: 'Free SVGs',
    frameworks: [],
    tags: ['icons', 'isometric', 'svg', 'free', 'features'],
  },
  {
    id: 'hugeicons',
    name: 'Hugeicons',
    category: 'visuals',
    kind: 'icons',
    priority: 8,
    summary: '66,000+ icons in 11 styles; 6,000+ are free in Stroke Rounded under the MIT licence.',
    useWhen: 'The icon set has to be complete enough that nobody hunts for a missing glyph halfway through the build.',
    install: null,
    url: 'https://hugeicons.com',
    repo: null,
    license: 'Stroke Rounded free set: MIT. Other styles and the full library are paid',
    frameworks: ['react', 'vue', 'flutter'],
    tags: ['icons', 'svg', 'mit', 'react', 'library'],
  },
  {
    id: 'neaticons',
    name: 'Neat Icons',
    category: 'visuals',
    kind: 'icons',
    priority: 9,
    summary: '8,676 icons in six styles on one 24px grid, with RTL and non-Latin currency symbols, as SVG, Figma and React.',
    useWhen: 'The product ships in the Middle East or needs one grid across line, solid, duotone and twotone.',
    install: null,
    url: 'https://neaticons.com',
    repo: null,
    license: 'Mix of free and paid styles — check the licence page',
    frameworks: ['react', 'figma'],
    tags: ['icons', 'rtl', '24px-grid', 'duotone', 'svg'],
  },
  {
    id: 'whirrls',
    name: 'Whirrls',
    category: 'visuals',
    kind: 'illustration',
    priority: 10,
    summary: 'Hand-drawn decorative illustrations and graphic elements for pages that need a human mark.',
    useWhen: 'The layout is clean and reads cold; one drawn element would carry personality the type cannot.',
    install: null,
    url: 'https://whirrls.com',
    repo: null,
    license: 'Paid asset library — check the terms',
    frameworks: [],
    tags: ['illustration', 'hand-drawn', 'decorative', 'svg', 'editorial'],
  },
  {
    id: 'sceneries',
    name: 'Sceneries',
    category: 'visuals',
    kind: 'imagery',
    priority: 11,
    summary: 'Curated, art-directed AI imagery where every visual ships with the prompt that produced it.',
    useWhen: 'Photography is the right layer but the scene does not exist yet, and you need the prompt to reproduce it.',
    install: null,
    url: 'https://sceneries.ai',
    repo: null,
    license: 'Hosted library — check the terms per collection',
    frameworks: [],
    tags: ['imagery', 'ai', 'prompts', 'photography', 'art-direction'],
  },
  {
    id: 'ideogram',
    name: 'Ideogram',
    category: 'visuals',
    kind: 'imagery',
    priority: 12,
    summary: 'A generative image and editing platform with a usable API, including reliable text inside images.',
    useWhen: 'A poster, a wordmark study or a typographic image is needed and a designer is not available.',
    install: null,
    url: 'https://ideogram.ai',
    repo: null,
    license: 'Hosted product with an API — paid plans',
    frameworks: [],
    tags: ['imagery', 'ai', 'poster', 'typography', 'api'],
    caveat: 'Check the licence for commercial use of a generated image before it becomes a brand asset.',
  },

  /* ------------------------------------------------------------- reference */
  {
    id: 'refero',
    name: 'Refero',
    category: 'reference',
    kind: 'inspiration',
    priority: 1,
    summary: 'Tens of thousands of web and iOS screenshots with search, so a layout decision can cite a real product.',
    useWhen: 'The brief says “like a fintech dashboard” and you need ten real examples before touching the grid.',
    install: null,
    url: 'https://refero.design',
    repo: null,
    license: 'Hosted gallery — reference only, do not copy the screens',
    frameworks: [],
    tags: ['inspiration', 'screenshots', 'ios', 'web', 'search', 'dashboard'],
  },
  {
    id: 'designbookmark',
    name: 'DesignBookmark',
    category: 'reference',
    kind: 'inspiration',
    priority: 2,
    summary: 'A searchable index of 2,900+ design, development and AI tools, plus animated buttons, menus and inputs you can try.',
    useWhen: 'You need to see how a micro-interaction is done, or find the one tool the stack is missing.',
    install: null,
    url: 'https://designbookmark.com',
    repo: null,
    license: 'Hosted index — reference only',
    frameworks: [],
    tags: ['inspiration', 'tools', 'animated', 'micro-interaction', 'index'],
  },
  {
    id: 'profiles-gallery',
    name: 'profiles.gallery',
    category: 'reference',
    kind: 'inspiration',
    priority: 3,
    summary: '857 startups and tech companies with their X and LinkedIn banners, logos, launch videos and OG images side by side.',
    useWhen: 'The brand needs a social kit and you want to see what actually survives a small banner crop.',
    install: null,
    url: 'https://profiles.gallery',
    repo: null,
    license: 'Hosted gallery — reference only',
    frameworks: [],
    tags: ['branding', 'social', 'banner', 'logo', 'og-image', 'launch'],
  },
  {
    id: 'vibrant',
    name: 'Vibrant Design',
    category: 'reference',
    kind: 'inspiration',
    priority: 4,
    summary: 'Curated website, section and UI inspiration with moodboards that turn into build notes for a coding agent.',
    useWhen: 'You are collecting direction for an agent and want the references to become an instruction, not a folder.',
    install: null,
    url: 'https://vibrant.design',
    repo: null,
    license: 'Hosted product — check the current plan',
    frameworks: [],
    tags: ['inspiration', 'moodboard', 'build-notes', 'agent', 'sections'],
  },
  {
    id: 'inspicado',
    name: 'Inspicado',
    category: 'reference',
    kind: 'inspiration',
    priority: 5,
    summary: 'Inspiration from real products: app screens, user flows, websites and creator ads.',
    useWhen: 'The design is an app, and the hard part is the flow between screens rather than one screen.',
    install: null,
    url: 'https://inspicado.com',
    repo: null,
    license: 'Hosted gallery — reference only',
    frameworks: [],
    tags: ['inspiration', 'app', 'flows', 'screens', 'ads'],
  },
  {
    id: 'awesome-design-stack',
    name: 'awesome-design-stack',
    category: 'reference',
    kind: 'index',
    priority: 7,
    summary: '427 link-checked web design resources across 19 categories, from landing and pricing patterns to Paper Shaders, Fontsource, Utopia and Fancy Components.',
    useWhen: 'You are stocking the toolbox for a new project and want one verified list instead of six stale bookmarks folders.',
    install: null,
    url: 'https://github.com/fluyeporlaweb/awesome-design-stack',
    repo: 'https://github.com/fluyeporlaweb/awesome-design-stack',
    license: 'CC0-1.0: public domain dedication, no attribution required',
    frameworks: [],
    tags: ['index', 'resources', 'shaders', 'fonts', 'components', 'link-checked', 'cc0'],
    caveat: 'It is a list, not a licence grant. Each linked project keeps its own terms, so check the entry you actually use.',
  },
  {
    id: 'awesome-3d-ai-websites',
    name: 'awesome-3d-ai-websites',
    category: 'reference',
    kind: 'index',
    priority: 8,
    summary: 'A curated 3D and WebGPU stack: live 60fps sites, engines (Three.js, R3F, TresJS, OGL), shader libraries (Theatre.js, Lygia, Lamina, Three.js Shading Language) and WGSL references.',
    useWhen: 'The brief is a 3D site and you need to choose the engine and the shading approach before any scene code is written.',
    install: null,
    url: 'https://github.com/maomyu/awesome-3d-ai-websites',
    repo: 'https://github.com/maomyu/awesome-3d-ai-websites',
    license: 'MIT for the list itself; every linked engine and demo keeps its own licence',
    frameworks: ['three', 'webgpu', 'wgsl'],
    tags: ['index', '3d', 'webgl', 'webgpu', 'wgsl', 'shaders', 'engines', 'three'],
    caveat: 'A small list with little curation history. Use it to find candidates, then read each project’s own documentation and licence.',
  },
  {
    id: 'recent-design',
    name: 'Recent',
    category: 'reference',
    kind: 'inspiration',
    priority: 9,
    summary: 'A design inspiration gallery of recent site and interface work, browsable as a feed rather than a searchable index.',
    useWhen: 'You want to see what shipped this month, not the canon of 2023 that every other gallery repeats.',
    install: null,
    url: 'https://recent.design',
    repo: null,
    license: 'Hosted gallery — reference only, do not copy the screens',
    frameworks: [],
    tags: ['inspiration', 'gallery', 'recent', 'web', 'design', 'reference'],
    caveat: 'Reference, not an asset source. Take the layout idea and build it in your own palette and type.',
  },
  {
    id: 'slidshift',
    name: 'Slidshift',
    category: 'reference',
    kind: 'templates',
    priority: 6,
    summary: '1,180 designed presentation slides in 45 categories, copyable into Figma or an agent, downloadable for PowerPoint and Keynote.',
    useWhen: 'A pitch deck or a launch deck is due and the layout should not be the thing that takes the time.',
    install: null,
    url: 'https://slidshift.com',
    repo: null,
    license: '135 slides free with an account; the rest are paid',
    frameworks: [],
    tags: ['slides', 'deck', 'pitch', 'templates', 'figma'],
  },
];

/** Category ids in registry order, plus `all`. */
export function stackCategoryIds() {
  return [...STACK_CATEGORIES.map((category) => category.id), 'all'];
}

/** One category record, or null. */
export function getStackCategory(id) {
  return STACK_CATEGORIES.find((category) => category.id === id) || null;
}

/** One entry by id, or null. */
export function getStackSkill(id) {
  return STACK_SKILLS.find((entry) => entry.id === id) || null;
}

/** Every entry id, in registry order. */
export function stackSkillIds() {
  return STACK_SKILLS.map((entry) => entry.id);
}

/** Counts per category, for a CLI header or a bot reply. */
export function stackCounts() {
  const counts = {};
  for (const category of STACK_CATEGORIES) counts[category.id] = 0;
  for (const entry of STACK_SKILLS) counts[entry.category] = (counts[entry.category] || 0) + 1;
  return counts;
}

function haystack(entry) {
  return [entry.id, entry.name, entry.category, entry.kind, entry.summary, entry.useWhen, entry.license, ...(entry.tags || []), ...(entry.frameworks || [])]
    .join(' ')
    .toLowerCase();
}

const STOP_WORDS = new Set([
  'for', 'the', 'and', 'with', 'that', 'this', 'from', 'into', 'your', 'you', 'our', 'are', 'was',
  'has', 'have', 'its', 'their', 'they', 'them', 'but', 'not', 'all', 'any', 'one', 'two', 'can',
  'will', 'should', 'would', 'more', 'most', 'when', 'where', 'which', 'what', 'how', 'why', 'need',
  'needs', 'want', 'wants', 'like', 'also', 'some', 'very', 'just', 'than', 'then', 'there', 'here',
]);

function tokens(value) {
  return String(value || '')
    .toLowerCase()
    .split(/[^a-z0-9.+#-]+/)
    .filter((token) => token.length > 2 && !STOP_WORDS.has(token));
}

/**
 * The whole registry, optionally filtered.
 *
 * @param {{category?: string, query?: string, framework?: string, kind?: string}} [options]
 * @returns {Array<object>}
 */
export function listSkillLibraries(options = {}) {
  const category = options.category && options.category !== 'all' ? options.category : null;
  const framework = options.framework ? String(options.framework).toLowerCase() : null;
  const kind = options.kind ? String(options.kind).toLowerCase() : null;
  const words = tokens(options.query);
  const order = new Map(STACK_CATEGORIES.map((entry, index) => [entry.id, index]));

  return STACK_SKILLS.filter((entry) => {
    if (category && entry.category !== category) return false;
    if (kind && entry.kind !== kind) return false;
    if (framework && !(entry.frameworks || []).map((value) => value.toLowerCase()).includes(framework)) return false;
    if (words.length) {
      const hay = haystack(entry);
      if (!words.every((word) => hay.includes(word))) return false;
    }
    return true;
  }).sort(
    (a, b) =>
      (order.get(a.category) ?? 99) - (order.get(b.category) ?? 99) ||
      a.priority - b.priority ||
      a.name.localeCompare(b.name),
  );
}

/**
 * Curate a stack for a brief.
 *
 * Deterministic: the same context always returns the same picks, so a review
 * comment and a CLI run agree on what was recommended.
 *
 * @param {object} [context]
 * @param {string} [context.category]  motion | ui | fonts | mockups | visuals | reference | all
 * @param {string} [context.need]      free text, e.g. "product hero with depth"
 * @param {string} [context.framework] react | next | vue | svelte | vanilla | python …
 * @param {number} [context.limit]     entries per category (default 3)
 * @returns {object}
 */
export function recommendStack(context = {}) {
  const category = context.category && stackCategoryIds().includes(context.category) ? context.category : 'all';
  const limit = Number.isFinite(context.limit) ? Math.max(1, Math.min(8, Math.trunc(context.limit))) : 3;
  const words = tokens(context.need);
  const framework = context.framework ? String(context.framework).toLowerCase() : '';
  const wanted = category === 'all' ? STACK_CATEGORIES.map((entry) => entry.id) : [category];

  const scored = STACK_SKILLS.map((entry) => {
    const hay = haystack(entry);
    let score = Math.max(0, 20 - entry.priority);
    const reasons = [];
    if (framework && (entry.frameworks || []).map((value) => value.toLowerCase()).includes(framework)) {
      score += 10;
      reasons.push(`works in ${framework}`);
    }
    for (const word of words) {
      if (!hay.includes(word)) continue;
      score += 8;
      reasons.push(`matches "${word}"`);
    }
    return { entry, score, reasons: [...new Set(reasons)] };
  });

  const picks = wanted
    .map((id) => {
      const meta = getStackCategory(id);
      const items = scored
        .filter((row) => row.entry.category === id)
        .sort((a, b) => b.score - a.score || a.entry.priority - b.entry.priority || a.entry.name.localeCompare(b.entry.name))
        .slice(0, limit)
        .map((row) => ({
          id: row.entry.id,
          name: row.entry.name,
          category: row.entry.category,
          kind: row.entry.kind,
          summary: row.entry.summary,
          useWhen: row.entry.useWhen,
          install: row.entry.install,
          url: row.entry.url,
          repo: row.entry.repo,
          license: row.entry.license,
          caveat: row.entry.caveat || null,
          why: row.reasons.length ? row.reasons.join(', ') : 'first pick in this shelf',
        }));
      return { category: id, name: meta ? meta.name : id, items };
    })
    .filter((group) => group.items.length);

  const note = words.length
    ? `Ranked against "${String(context.need).trim()}"${framework ? ` for ${framework}` : ''}.`
    : 'Ordered by editorial priority: the first entry is the one to reach for.';

  return {
    ok: true,
    category,
    need: context.need ? String(context.need).trim() : null,
    framework: framework || null,
    limit,
    note,
    categories: STACK_CATEGORIES,
    picks,
    practices: STACK_PRACTICES,
    total: STACK_SKILLS.length,
  };
}

/**
 * The stack hints that belong beside an audit: what to add, given what the
 * audit found.
 *
 * @param {Array<{id: string}>} [findings]
 * @returns {Array<{id: string, title: string, why: string, url: string, install: string|null}>}
 */
export function stackHintsFor(findings = []) {
  const ids = new Set(findings.map((finding) => finding && finding.id).filter(Boolean));
  const hints = [];
  const add = (id, why) => {
    const entry = getStackSkill(id);
    if (!entry || hints.some((hint) => hint.id === entry.id)) return;
    hints.push({ id: entry.id, title: entry.name, why, url: entry.url, install: entry.install, category: entry.category });
  };

  if (ids.has('reduced-motion') || ids.has('motion-library-reduced-motion') || ids.has('animated-background')) {
    add('motion', 'Motion ships `useReducedMotion()` and `MotionConfig reducedMotion="user"`, so the guard is one import.');
  }
  if (ids.has('static-hero-no-depth') || ids.has('flat-hero-media')) {
    add('shots', 'Frame a real capture instead of drawing a browser window, then layer two more depth planes behind it.');
  }
  if (ids.has('generic-placeholder-mockup')) {
    add('shots', 'A real screenshot in a device frame replaces the placeholder boxes in one export.');
  }
  if (ids.has('third-party-font-cdn') || ids.has('ai-default-fonts')) {
    add('fontshare', 'Self-host the WOFF2 from your own domain and remove the third-party font request.');
  }
  if (ids.has('purple-indigo-gradient') || ids.has('gradient-text-headline') || ids.has('glassmorphism')) {
    add('gradient-lab', 'Build the gradient deliberately and export the ramp, instead of stacking two Tailwind stops.');
  }
  if (ids.has('primitive-character') || ids.has('webgl-disposal')) {
    add('lume', 'Real 3D in the DOM with lit materials, so the character can be a scanned model rather than a sphere.');
  }
  if (ids.has('uniform-card-grid') || ids.has('bordered-container') || ids.has('split-hero')) {
    add('refero', 'Ten real screens beat one memory of a dashboard: pick the architecture from evidence.');
    add('magic-ui', 'One animated section, copied as source, breaks the grid without adding a dependency.');
  }
  if (!hints.length) {
    add('shadcn-ui', 'The accessible base layer every other component library on this list assumes.');
    add('motion', 'Spring and scroll motion in one small library, with the reduced-motion guard built in.');
  }

  return hints.slice(0, 4);
}

/** Markdown directory of the registry, used by MCP and the docs build. */
export function stackMarkdown(category = 'all') {
  const groups = category === 'all' ? STACK_CATEGORIES : STACK_CATEGORIES.filter((entry) => entry.id === category);
  const lines = [`# The Non-Slop Stack`, '', `${STACK_SKILLS.length} curated motion engines, component libraries, typefaces, mockup tools, visual sources and reference galleries.`, ''];
  for (const group of groups) {
    const entries = STACK_SKILLS.filter((entry) => entry.category === group.id);
    if (!entries.length) continue;
    lines.push(`## ${group.name}`, '', group.blurb, '');
    for (const entry of entries) {
      lines.push(`### ${entry.name}`);
      lines.push('');
      lines.push(entry.summary);
      lines.push('');
      lines.push(`- **Use when:** ${entry.useWhen}`);
      if (entry.install) lines.push(`- **Install:** \`${entry.install}\``);
      lines.push(`- **Where:** ${entry.url}`);
      if (entry.repo) lines.push(`- **Source:** ${entry.repo}`);
      lines.push(`- **Licence:** ${entry.license}`);
      if (entry.caveat) lines.push(`- **Watch out:** ${entry.caveat}`);
      lines.push('');
    }
  }
  lines.push('## Practices that make it a stack', '');
  for (const practice of STACK_PRACTICES) lines.push(`- **${practice.title}.** ${practice.detail}`);
  lines.push('');
  return lines.join('\n');
}

/** One-line summary for a bot reply or the CLI header. */
export function stackSummaryText() {
  const counts = stackCounts();
  return STACK_CATEGORIES.map((category) => `${counts[category.id]} ${category.id}`).join(' · ');
}

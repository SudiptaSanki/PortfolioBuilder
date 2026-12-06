/* ============================================================
   MOTION INDEX — the forty effects, in the words a motion
   designer would use for them, in two parts.

   Each entry names the effect, the other names it goes by, the
   family that demonstrates it, and three plain sentences: what
   it is, when it earns its place, and the technique underneath.
   The dedicated family for every one of these lives in
   `src/families/motion-encyclopedia.js`.
   ============================================================ */

export const MOTION_CATS = ["All", "Entrance", "Transition", "Text", "Depth", "Feedback", "Ambient", "Physics"];

export const EFFECTS = [
  {
    name: "Zoom through",
    aka: "camera dolly, portal zoom, z-push",
    cat: "Depth",
    family: "zoom-through",
    what: "The camera moves in on the Z axis, so the frame grows because the content is closer, not because it is scaled up. Panels pass the lens one after another and the last one becomes the page.",
    when: "Opening a case study or a product, or changing scene, when you want the viewer to feel they went somewhere rather than that something faded.",
    tech: "translateZ on layered planes inside one fixed perspective"
  },
  {
    name: "Pop-in",
    aka: "spring entrance, pop-in animation",
    cat: "Entrance",
    family: "pop-in",
    what: "An element arrives from 85% scale at zero opacity and springs three percent past full size before it settles. It is the lightest entrance there is: two properties, one curve.",
    when: "Badges, toasts, chips, list rows, anything that should feel placed rather than flown in. Not for a whole page or a hero.",
    tech: "cubic-bezier(0.34, 1.56, 0.64, 1) on transform and opacity"
  },
  {
    name: "Liquid transition",
    aka: "gooey effect, metaball merge, viscous wipe",
    cat: "Transition",
    family: "liquid-transition",
    what: "Two bodies that touch become one body. Between them is a bridge of colour that stretches and snaps, so the change reads as one fluid surface splitting instead of two elements crossing.",
    when: "A toggle, a filter chip, or a state change where a hard cut would feel mechanical and a crossfade would feel thin.",
    tech: "feGaussianBlur, then an alpha matrix at 19/-8, then feBlend"
  },
  {
    name: "Count-up",
    aka: "odometer, number roll-up, tally",
    cat: "Text",
    family: "count-up",
    what: "Digits roll to a new value in clipped slots, the way a mechanical odometer turns. The figure builds from the left and lands on the real number.",
    when: "A number that matters: revenue, users, a score. Once, while the figure is already on screen, and never as a loop.",
    tech: "one 1em slot per digit, translateY between the old and new glyph, tabular numerals"
  },
  {
    name: "Particles",
    aka: "particle field, emitter, embers, confetti",
    cat: "Ambient",
    family: "particles",
    what: "A field of small moving points that gives a still surface air: embers, dust, snow, confetti. The count stays fixed and the motion is a drift, not a simulation.",
    when: "A hero or an empty state that needs life without a video file, and any moment where celebration is earned rather than assumed.",
    tech: "Canvas 2D, one draw call per particle, a loop that stops with the node"
  },
  {
    name: "Mask transition",
    aka: "clip-path wipe, iris, reveal",
    cat: "Transition",
    family: "mask-transition",
    what: "A moving shape cuts one layer away to reveal the next: an inset wipe, a circle that grows from its own centre, or a pair of doors. The layer underneath never moves.",
    when: "Image swaps, before and after states, section changes that need a direction of travel rather than a fade.",
    tech: "clip-path inset(), circle() or polygon() animated on one element"
  },
  {
    name: "Kinetic typography",
    aka: "moving type, kinetic type, split text",
    cat: "Text",
    family: "kinetic-type",
    what: "Type treated as a material: letters offset on a wave, stretch under the pointer, or scroll past as one line. The words are the visual, not a label on it.",
    when: "A headline or a section marker, for a moment. If the reading matters more than the look, leave the letters alone.",
    tech: "one span per letter, a looping keyframe, a per-letter delay"
  },
  {
    name: "Shape morph",
    aka: "morphing, path tween, blob morph",
    cat: "Transition",
    family: "shape-morph",
    what: "One outline becomes another with the same number of points, so the shape bends instead of crossfading. The in-between frames are real geometry, not a blend of two images.",
    when: "A state that changes form: a square that becomes a star, a pill that becomes a blob, an icon that becomes a check.",
    tech: "clip-path polygon(), point by point; or border-radius keyframes for blobs"
  },
  {
    name: "Parallax",
    aka: "multi-plane, depth layers, differential motion",
    cat: "Depth",
    family: "parallax",
    what: "Layers move at different speeds against the same input, so the near ones outrun the far ones. That difference is the entire effect; the movement itself can be tiny.",
    when: "Scenes with real depth, hero art, and scroll sections where you want the page to feel like a window.",
    tech: "one pointer or scroll value, multiplied per plane"
  },
  {
    name: "Glitch",
    aka: "RGB split, chromatic aberration, data corruption",
    cat: "Feedback",
    family: "glitch",
    what: "A short broken frame: the colour channels separate, horizontal slices jump sideways, scanlines tear. It reads as damage because the layers disagree for a few hundred milliseconds.",
    when: "An error, a corrupted feed, a technical theme. Keep it under half a second, and never on body copy someone has to read.",
    tech: "two offset copies clipped into slices, on a stepped timeline, removed by timer"
  },
  {
    name: "Burst",
    aka: "radial burst, spark burst, celebration",
    cat: "Feedback",
    family: "burst",
    what: "One point throws sparks outward and two rings expand past them. The sparks are dots on transform transitions at staggered angles; nothing is drawn on a canvas.",
    when: "A confirmed action, a reward, a small celebration. One burst per action, never a fountain.",
    tech: "twelve absolutely positioned dots plus two scaling rings, removed after 700 ms"
  },
  {
    name: "Shape transition",
    aka: "container morph, pill to panel",
    cat: "Transition",
    family: "shape-transition",
    what: "A control changes its own geometry: a pill becomes a panel, a chip becomes a card. The content swaps inside one box that grows, so the change has a direction.",
    when: "A trigger that opens into its own content, when a full modal would be too heavy for the moment.",
    tech: "width, height and border-radius on one element; the two contents crossfade"
  },
  {
    name: "Typewriter",
    aka: "typing effect, caret reveal, terminal text",
    cat: "Text",
    family: "typewriter",
    what: "Characters appear one at a time behind a caret, hold, delete, and start the next line. The rhythm is the effect: type slower than you delete.",
    when: "A short spoken-feeling line: a terminal, a prompt, a rotating tagline. It holds attention briefly, and it blocks reading.",
    tech: "a timed loop appending one character per tick, a caret with a blink animation"
  },
  {
    name: "Motion trail",
    aka: "ghosting, afterimage, cursor trail",
    cat: "Ambient",
    family: "motion-trail",
    what: "Ghosts of a moving element lag behind it at decreasing opacity, so speed becomes visible. Each ghost chases the one in front, which is why a trail bends around a corner instead of retracing it.",
    when: "Cursor work, pointer-led showcases, anything where you want to show where something came from.",
    tech: "a chain of elements that lerp toward the previous one, shrinking and fading"
  },
  {
    name: "Flip",
    aka: "3D flip, FLIP layout transition",
    cat: "Transition",
    family: "flip",
    what: "Two effects share the name. A card turns over on its Y axis; an element travels to a new layout position without jumping there. Both hide the seam of a change.",
    when: "Two-sided content, and list reorders where the eye has to follow the item that moved.",
    tech: "rotateY with backface-visibility; First, Last, Invert, Play for layout"
  },
  {
    name: "Liquid motion",
    aka: "fluid blob, organic surface, lava",
    cat: "Ambient",
    family: "liquid-motion",
    what: "A slow continuous reshaping of blobs and surfaces, with no beginning and no end. The durations differ on purpose so the shape never repeats a frame exactly.",
    when: "Backgrounds behind quiet content, an ambient hero, a waiting state that should breathe.",
    tech: "blurred shapes on long, offset border-radius keyframes"
  },
  {
    name: "Line draw",
    aka: "stroke draw, self-drawing path, dash reveal",
    cat: "Text",
    family: "line-draw",
    what: "A path draws itself from its first point to its last, the way it would be written. The geometry never changes; only the visible length does.",
    when: "Underlines, signatures, diagrams, a check that confirms. Best once, on entry, and never in a loop.",
    tech: "stroke-dasharray set to the measured length, stroke-dashoffset to zero"
  },
  {
    name: "Overshoot",
    aka: "elastic, spring settle, bounce past target",
    cat: "Physics",
    family: "overshoot",
    what: "Motion passes its target, comes back, and settles. How far past the target it travels is the character of the effect: two percent is a switch, ten is a toy.",
    when: "Toggles, draggable things, anything that should feel physical rather than placed.",
    tech: "a spring integrator; or cubic-bezier(0.34, 1.56, 0.64, 1) for one curve"
  },
  {
    name: "Light sweep",
    aka: "sheen, specular sweep, shine",
    cat: "Ambient",
    family: "light-sweep",
    what: "A specular band travels across a surface, the way light moves over brushed metal. The band is white-to-transparent, skewed, and clipped by the surface it crosses.",
    when: "Premium surfaces, a loading state on a card, one accent on a page that needs a glint. Once per few seconds at most.",
    tech: "a skewed gradient on translateX, masked to the surface"
  },
  {
    name: "Impact shake",
    aka: "error shake, jitter, denial",
    cat: "Feedback",
    family: "impact-shake",
    what: "A short horizontal jitter that decays fast, sometimes with a fraction of a degree of rotation. The amplitude halves each swing, so it lands as an impact rather than a wobble.",
    when: "A rejected action, a wrong code, a heavy hit. It marks the moment; the message still has to do the explaining.",
    tech: "a keyframe of halving amplitude over 460 ms, added by class and removed on animationend"
  },
  /* ============================================================
     PART TWO — the second twenty, from Charles Liu's part 2.
     Same three sentences and the same family contract: name,
     other names, what it is, when it earns its place, technique.
     ============================================================ */
  {
    name: "Shatter",
    aka: "glass break, crack, fracture, smash",
    cat: "Feedback",
    family: "shatter-glass-fx",
    part: 2,
    what: "A surface breaks along cracks and the pieces leave frame. What sells it is the order: the crack draws first in under 350 ms, the flash is one frame, and only then do the shards travel, each on its own vector.",
    when: "A destructive action, a failure state, a game-like confirmation. Once per action: a surface that keeps shattering reads as decoration.",
    tech: "twelve clip-path polygons cut from one grid, transform per shard, stroke-dashoffset for the crack"
  },
  {
    name: "Exploded view",
    aka: "assembly view, teardown, layered stack",
    cat: "Depth",
    family: "exploded-view-fx",
    part: 2,
    what: "The parts of one object separate along an axis so you can see how it is made, then come back together. The gaps are even because every layer is displaced by its own index from one shared number.",
    when: "A product with internals, a hardware or UI architecture diagram, a spec sheet. Not for content that has no layers to explain.",
    tech: "preserve-3d on a tilted stage, translateZ = index × one variable, one range control"
  },
  {
    name: "Text scramble",
    aka: "decode, glyph shuffle, cipher reveal",
    cat: "Text",
    family: "text-scramble-fx",
    part: 2,
    what: "Random glyphs stand in for the letters and resolve one at a time until the real word is left. The rhythm is the point: the word arrives left to right rather than appearing all at once.",
    when: "A technical or editorial headline, a loading state with attitude, a label that changes value. Keep it to a short word, once.",
    tech: "per-character timers or one interval, a glyph set, a lock frame of 12 + 5i"
  },
  {
    name: "Pixelate",
    aka: "mosaic, blocky transition, lo-fi dissolve",
    cat: "Transition",
    family: "pixelate-switch-fx",
    part: 2,
    what: "The image breaks into large blocks, then resolves as the new image. Real pixelation is a resolution drop, not a blur, which is why the blocks stay square and the edges stay hard throughout.",
    when: "A scene change with a playful or digital theme, a gallery swap, a reveal that should not feel like a fade.",
    tech: "draw into a small canvas with imageSmoothingEnabled off, upscale with the same flag, bell-curve the cell size"
  },
  {
    name: "Page curl",
    aka: "corner peel, dog-ear, fold back",
    cat: "Transition",
    family: "page-curl-fx",
    part: 2,
    what: "A corner lifts and folds back over the sheet, with a shadow that follows the fold. The cut has to come out of the page itself and the flap has to occupy exactly that cut, or the illusion separates.",
    when: "Paper-like surfaces: a note, a ticket, a story page, a calendar. It says the surface is a physical sheet and the corner is an affordance.",
    tech: "clip-path inset polygon on the sheet, a matching triangle with a 315° gradient and drop-shadow"
  },
  {
    name: "Wave text",
    aka: "sine type, ripple letters, bobbing type",
    cat: "Text",
    family: "wave-text-fx",
    part: 2,
    what: "Each letter rises and falls on the same sine, offset in time, so the line reads as one wave passing through the word instead of letters moving independently.",
    when: "A playful headline, a loading word, a music or event label. Not for a sentence someone has to read quickly.",
    tech: "one keyframe per glyph, negative delay = index × stagger, amplitude as a custom property"
  },
  {
    name: "Cube transition",
    aka: "cube rotate, turntable, 3D carousel",
    cat: "Transition",
    family: "cube-transition-fx",
    part: 2,
    what: "The view turns like a physical cube: the current face rotates out while the next face rotates in on a shared centre. Four faces and one rotateY is the whole rig.",
    when: "A small set of peer views — steps, photos, product angles — where the spatial relationship is part of the meaning.",
    tech: "preserve-3d, four faces at rotateY × 90° + translateZ, one angle on the parent"
  },
  {
    name: "Kaleidoscope",
    aka: "radial mirror, mandala, symmetry bloom",
    cat: "Ambient",
    family: "kaleidoscope-fx",
    part: 2,
    what: "One motif is mirrored and repeated around a centre until it becomes a flower. The repetition is rotational, so the eye reads symmetry rather than copies.",
    when: "An ambient hero, a loading scene, a decorative canvas behind quiet content. It wants space and no competing type.",
    tech: "canvas save/rotate/scale(-1,1), n wedges, one motif function"
  },
  {
    name: "Text mask",
    aka: "background-clip text, knockout type, material fill",
    cat: "Text",
    family: "text-mask-fx",
    part: 2,
    what: "The letters are a window: a gradient, a pattern or a moving surface shows only where the glyphs are. The type never changes; the material behind it does.",
    when: "A hero word, a section marker, an editorial pull quote. Works best on large type and a short word.",
    tech: "background-clip: text with a transparent colour, background-size over 200%, animated position"
  },
  {
    name: "Push transition",
    aka: "shove, slide-through, scene push",
    cat: "Transition",
    family: "push-transition-fx",
    part: 2,
    what: "The incoming panel physically shoves the outgoing one out of frame. Both move at the same speed and touch at the seam, which is what makes it a push rather than a crossfade or a slide over.",
    when: "Step-by-step content, onboarding, a carousel with a clear direction. It implies sequence, so do not use it for unrelated views.",
    tech: "a flex track already holding every scene, one translateX, no second animation"
  },
  {
    name: "Variable font animation",
    aka: "axis morph, weight animation, variable type",
    cat: "Text",
    family: "variable-font-anim-fx",
    part: 2,
    what: "Type changes weight or width continuously along a font's own axis, so the in-between weights are real instances rather than a jump between two cuts. It is the smoothest way to make type feel alive.",
    when: "A hover on a wordmark, a headline that responds to scroll, a brand that wants one typeface to do many jobs.",
    tech: "font-variation-settings: 'wght' var(--w), one number driving weight and tracking"
  },
  {
    name: "Motion path",
    aka: "path follow, bezier travel, trajectory",
    cat: "Physics",
    family: "motion-path-fx",
    part: 2,
    what: "An element travels along a route instead of a straight line, so its speed and direction come from the curve. Scrubbing the same distance value is how you prove the path is real geometry.",
    when: "A journey, a map, a process diagram, a guided tour. Anywhere the route itself carries meaning.",
    tech: "SVG getPointAtLength on a path, progress from 0 to length, dashoffset for the trail"
  },
  {
    name: "Blinds transition",
    aka: "venetian, slat reveal, shutter wipe",
    cat: "Transition",
    family: "blinds-transition-fx",
    part: 2,
    what: "The next scene opens through horizontal slats that collapse in sequence. The stagger and the alternating origin are the effect: all slats at once is just a wipe.",
    when: "A bold scene change, a fashion or film mood, a reveal with a physical rhythm. It is loud, so once per page.",
    tech: "nine full-width strips on scaleY, alternating transform-origin, 36 ms stagger"
  },
  {
    name: "Repeater",
    aka: "radial array, clone ring, instance pattern",
    cat: "Ambient",
    family: "repeater-ring-fx",
    part: 2,
    what: "One shape is copied around a centre until the copies become a ring or a spiral. Per-copy angle, radius and delay come from the index, so a single source becomes a living pattern.",
    when: "A loader, an audio visual, a decorative dial, a background pattern that should move as one object.",
    tech: "n copies, rotate(i × step) translateY(radius), negative delay per copy"
  },
  {
    name: "Text on a path",
    aka: "textPath, curved type, type on an arc",
    cat: "Text",
    family: "text-on-path-fx",
    part: 2,
    what: "Letters follow a curve, each glyph rotating with the path's tangent, so the baseline stays honest around the bend. They are still real characters, not an image of type.",
    when: "A seal, a badge, a circular logo, an editorial ribbon. Keep the curve gentle or the line becomes hard to read.",
    tech: "SVG textPath on a defined path, animate startOffset as a percentage"
  },
  {
    name: "Stop-motion style",
    aka: "stepped animation, frame-by-frame, handmade cadence",
    cat: "Ambient",
    family: "stop-motion-fx",
    part: 2,
    what: "Motion is held in discrete poses at a low frame rate instead of eased. The gaps between frames are visible on purpose, and a tiny registration wobble sells the hand-placed camera.",
    when: "A crafted or nostalgic brand, a paper-cut illustration, a playful character. Not for functional feedback that must feel instant.",
    tech: "steps() timing at 8 or 12 fps, a pose keyframe, a stepped camera offset"
  },
  {
    name: "Wiggle",
    aka: "jitter, micro-shake, quiver",
    cat: "Physics",
    family: "wiggle-jitter-fx",
    part: 2,
    what: "A small organic shake with a frequency and an amplitude you can tune. Below two pixels it reads as unease or life; above four it reads as an error.",
    when: "A live badge, a hand-drawn sticker, an avatar, an empty state that should feel nervous rather than broken.",
    tech: "one keyframe loop with an amplitude variable, duration = 1 ÷ frequency"
  },
  {
    name: "Ping-pong loop",
    aka: "alternate, yoyo, back-and-forth",
    cat: "Ambient",
    family: "ping-pong-loop-fx",
    part: 2,
    what: "A loop that runs forward, then reverses, so there is no cut at the end. The phase indicator is not a progress bar: it is the loop telling you which leg it is on.",
    when: "A breathing loader, a demo that should not restart, a comparison that needs both directions. Anything where a jump cut would break the calm.",
    tech: "animation-direction: alternate, one duration per leg, a paused-aware clock for the label"
  },
  {
    name: "Line boil",
    aka: "boiling line, rough animation, sketch wobble",
    cat: "Ambient",
    family: "line-boil-fx",
    part: 2,
    what: "The same drawing is redrawn two or three times with coordinates a pixel apart, then cycled at 8 fps. Nothing moves, yet the line will not sit still — the way hand-inked animation breathes.",
    when: "Editorial illustration, a hand-drawn diagram, a mascot, a sketchy empty state. It fights clean geometry, so keep it away from UI chrome.",
    tech: "three jittered copies of each path, deterministic seeds, a 125 ms frame swap"
  },
  {
    name: "Split screen",
    aka: "split view, divider, before/after compare",
    cat: "Transition",
    family: "split-screen-fx",
    part: 2,
    what: "Two viewports share a frame and a divider you can drag. The value is comparison: the same scene under two treatments, or two takes running in the same clock.",
    when: "Before and after, two grades of one image, a product comparison, a synchronized pair of demos.",
    tech: "one --split percentage driving two inset clip-paths and one handle position"
  }
];

export const EFFECT_BY_NAME = {};
EFFECTS.forEach(function (e) { EFFECT_BY_NAME[e.name] = e; });

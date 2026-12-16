# Prompt: Photographer, Filmmaker & Visual Director Portfolio

Design a low-chrome darkroom showcase emphasizing visual work and frame pacing.

## Agent Instructions
1. Call `search_templates` for `"photographer filmmaker darkroom"` and inspect the matching layout via `get_template_code`.
2. Apply Design Skill `cinematic-darkroom` (`#050507` background, `#101014` frame chrome, `#e7b86b` accent).
3. Compose:
   - Quiet top bar with name, reel filter (`Documentary`, `Commercial`, `35mm Stills`), and booking email.
   - Full-width contact sheet / snap reel (`Sliders` category) with keyboard Left/Right support.
   - Director credits table sorted chronologically by year and festival selection.
   - Lazy-loaded media gallery with explicit `aspect-ratio` containers so `CLS = 0`.
4. Never autoplay unmuted audio or heavy WebGL shaders simultaneously on mobile viewports.

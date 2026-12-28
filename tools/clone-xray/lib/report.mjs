// Clone X-Ray — REPORT.md generator + copy-ready original-rebrand rebuild prompt.

import fs from 'node:fs';
import path from 'node:path';

const md = (s) => String(s == null ? '' : s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
const code = (s) => '`' + String(s == null ? '' : s).replace(/`/g, 'ˋ') + '`';
const trunc = (s, n) => { s = String(s == null ? '' : s); return s.length > n ? s.slice(0, n - 1) + '…' : s; };

export function REBUILD_PROMPT(spec) {
  const { tokens, meta, hoverEffects, animations, blueprint, blueprint: bp } = spec;
  const pal = tokens.roles;
  const typo = tokens.typography;
  const sc = animations.scrollChoreography;
  const topEffects = hoverEffects.effects.slice(0, 6).map((e) => `  - #${e.effectNo} ${e.tag}${e.text ? ' "' + trunc(e.text, 28) + '"' : ''}: ${e.effectTypes.join(' + ')} (${e.transitions.map((t) => t.durationMs + 'ms ' + t.easing).join(', ') || 'no transition'})`).join('\n');
  const kf = animations.keyframes.slice(0, 6).map((k) => k.name).join(', ');
  const secs = blueprint.sections.filter((s) => ['header', 'main', 'footer'].includes(s.kind) || s.kind === 'section').slice(0, 10).map((s) => `  ${s.kind}${s.label ? ' — ' + trunc(s.label, 40) : ''} (${s.height}px tall)`).join('\n');
  const failed = bp.audit.flags.filter((f) => !f.pass).map((f) => f.id);
  const colors = (arr) => arr.map((c) => `${c.token ? c.token.replace('--xray-', '') : 'c'} ${c.hex}`).join(', ');
  const typeLine = (k) => { const r = typo.roles[k]; return r ? `${k}: ${r.primaryFamily} ${r.size}/${r.lineHeight} w${r.weight}, tracking ${r.letterSpacing}, ${r.colorHex}` : null; };

  return `You are rebuilding ${spec.meta.title || spec.name} (${spec.meta.url}) as a 100% original website. Study the extracted Clone X-Ray report below and re-create its design system, layout grammar, interaction physics and motion choreography under a completely new identity.

## Extracted system (study reference — do NOT reuse names, copy, logos, photos or video)
- Palette: bg ${pal.bg ? pal.bg.hex + ' (' + pal.bg.oklch + ')' : 'n/a'}; surfaces ${colors(pal.surfaces) || 'n/a'}; ink ${colors(pal.ink) || 'n/a'}; accents ${colors(pal.accents) || 'n/a'}; borders ${colors(pal.borders) || 'n/a'}.
- Typography: ${[typeLine('display'), typeLine('h1'), typeLine('body'), typeLine('button'), typeLine('mono')].filter(Boolean).join(' · ')}.
- Shape: radii ${tokens.shape.radii.slice(0, 5).map((r) => r.value).join(', ') || 'n/a'}; spacing values by frequency ${tokens.shape.spacingTop.slice(0, 8).map((s) => s.value).join(', ') || 'n/a'}; shadows ${tokens.shape.shadows.length} distinct; backdrop filters ${tokens.shape.backdropFilters.length}; grid patterns ${tokens.shape.grids.slice(0, 3).map((g) => g.value.split('  [')[0]).join(' | ') || 'n/a'}.
- Page architecture (1440×900, ${meta.scrollHeight}px tall):
${secs || '  (see section blueprint)'}
- Motion: @keyframes [${kf || 'none'}]; scroll-linked elements ${sc.summary.scrollLinkedTransform}, parallax ${sc.summary.parallax}, opacity reveals ${sc.summary.opacityReveal}, sticky pins ${sc.summary.sticky}; libraries observed: ${animations.libraries.map((l) => l.name).join(', ') || 'none detected'}.
- Hover recipes (top): 
${topEffects || '  none captured'}
- Audit flags raised on the reference: ${failed.join(', ') || 'none'}.

## Hard rules for the rebuild
1. ORIGINALITY: 100% original brand name, logo, copy, project/client names, menu items, addresses, emails (.example or the user's own domain), illustrations, photography and video. Never reuse the reference's name, text, images, fonts' licensed files, logos, or trademark. Verified copyright-free media only (Pexels/Unsplash with &fm=jpg, Wikimedia Commons, or newly generated assets).
2. Translate the structure, not the skin: keep the section rhythm, type-role hierarchy (display / body / accent), 60-30-10 colour balance, radii/spacing logic, hover physics and scroll choreography — then fix every audit flag the reference failed (${failed.join(', ') || 'apply the full ui-skills craft checklist'}).
3. Craft invariants: every :hover wrapped in @media (hover: hover); no ease-in opens; no scale(0) starts; aspect-ratio on every image/video; text-wrap: balance/pretty; tabular-nums on numbers; ≥44×44px touch targets; instant :focus-visible rings; prefers-reduced-motion fallback; zero horizontal overflow at 1440×900, 390×844 and 844×390.
4. Build a real, connected, scrollable site — normal vertical wheel scrolling must always carry the visitor down the page; zero scroll traps; inline contact/inquiry form with validation; clean footer.
5. Stack-flexible: React 18 + Vite, Vue 3.5 + Vite, Next.js 15 static export, Svelte 5, or vanilla HTML/CSS/JS — pick what serves the design best. Self-host fonts and assets (no CDN leaks).
6. Verify in Playwright at 1440×900, 390×844, 844×390 and prefers-reduced-motion: 0 console/page errors, 0px overflow, CLS < 0.02, Hover-Delta on every interactive control, CSSOM checks clean.`;
}

export function writeReports({ outDir, spec, tokensCss }) {
  const { meta, tokens, hoverEffects, animations, blueprint } = spec;
  const L = [];
  const P = (s = '') => L.push(s);

  P(`# Clone X-Ray Report — ${meta.title || meta.name}`);
  P();
  P(`> **Target:** ${meta.url} · **Extracted:** ${meta.extractedAt} · **Viewport:** desktop ${meta.viewport.width}×${meta.viewport.height}${meta.mobile && meta.mobile.captured ? ', mobile 390×844, landscape 844×390' : ''} · **Page:** ${meta.scrollHeight}px tall, ${meta.domNodes} DOM nodes · **Tool:** ${meta.generator}`);
  P('>');
  P('> Study reference only. Rebuild under 100% original branding, copy, and licensed/generated media — see the rebuild prompt at the end.');
  P();

  // ── 0. At a glance
  const fails = blueprint.audit.flags.filter((f) => !f.pass);
  P('## At a glance');
  P();
  P(`| Metric | Value |`);
  P(`| --- | --- |`);
  P(`| Screenshots | ${meta.screenshots.length} (${meta.screenshots.filter((s) => s.kind === 'scroll').length} scroll steps, hover crops ${meta.screenshots.filter((s) => s.kind === 'hover').length}) |`);
  P(`| Unique colours | ${tokens.uniqueColors} · palette tokens ${tokens.palette.filter((p) => p.token).length} |`);
  P(`| Typography roles | ${Object.keys(tokens.typography.roles).length} across ${tokens.typography.families.length} families (${tokens.typography.families.map((f) => f.family).join(', ')}) |`);
  P(`| Hover effects | ${hoverEffects.meta.changed} captured (${hoverEffects.meta.changedOnHover} on hover, ${hoverEffects.meta.changedOnFocusVisible} on focus-visible) of ${hoverEffects.meta.tested} tested / ${hoverEffects.meta.candidatesDiscovered} candidates |`);
  P(`| @keyframes | ${animations.keyframes.length} — ${animations.keyframes.map((k) => code(k.name)).join(', ') || 'none'} |`);
  P(`| Runtime animations | ${animations.webAnimations.length} from document.getAnimations() |`);
  P(`| Scroll choreography | ${animations.scrollChoreography.changedCount} of ${animations.scrollChoreography.trackedCount} tracked elements change with scroll — ${Object.entries(animations.scrollChoreography.summary).map(([k, v]) => `${k} ${v}`).join(', ')} |`);
  P(`| Sections | ${blueprint.counts.sections} regions · ${blueprint.counts.headings} headings · ${blueprint.counts.images} images · ${blueprint.counts.buttons} buttons · ${blueprint.counts.links} links |`);
  P(`| Anti-slop audit | **${blueprint.audit.summary.passed}/${blueprint.audit.summary.total} passed** (${blueprint.audit.summary.score}%)${fails.length ? ' — flags: ' + fails.map((f) => code(f.id)).join(', ') : ''} |`);
  P(`| Stack signatures | ${animations.libraries.map((l) => `${l.name} (${l.evidence})`).join('; ') || 'none detected'} |`);
  P();

  // ── 1. Screenshots
  P('## 1. Screenshots (`shots/`)');
  P();
  P('| File | Size | Caption |');
  P('| --- | --- | --- |');
  for (const s of meta.screenshots) P(`| ${code(s.file)} | ${s.w}×${s.h} | ${md(s.caption)} |`);
  P();

  // ── 2. Palette
  P('## 2. Design tokens — colour');
  P();
  P('Ranked by usage. Click a swatch in `viewer.html` to copy its hex; `tokens.css` ships every role as a `--xray-*` custom property.');
  P();
  P('| Token | Role | Hex | OKLCH | Chroma | Uses | Where |');
  P('| --- | --- | --- | --- | --- | --- | --- |');
  const roleRows = tokens.palette.filter((p) => p.token);
  for (const c of roleRows) P(`| ${code(c.token)} | ${c.role} | ${code(c.css || c.hex)} | ${code(c.oklch)} | ${c.chroma} | ${c.count} | ${md((c.samples || []).join(', '))} |`);
  const neutrals = tokens.palette.filter((p) => !p.token).slice(0, 8);
  if (neutrals.length) {
    P();
    P('Other observed neutrals: ' + neutrals.map((c) => `${code(c.hex)} (${c.count}×)`).join(', '));
  }
  P();
  const inkContrast = tokens.contrast.filter((c) => c.token.includes('ink'));
  if (inkContrast.length) {
    P('**Text contrast vs `--xray-bg`:** ' + inkContrast.map((c) => `${code(c.token)} ${c.ratio}:1 ${c.passAA ? 'AA ✓' : c.passAAAlarge ? 'AA-large only' : 'FAIL'}`).join(' · '));
    P();
  }
  if (tokens.roles.accents.length) P('**Accents:** ' + tokens.roles.accents.map((c) => `${code(c.token)} ${code(c.hex)} ${code(c.oklch)}`).join(' · '));
  if (tokens.roles.borders.length) P('**Borders:** ' + tokens.roles.borders.map((c) => `${code(c.token)} ${code(c.hex)}`).join(' · '));
  if (tokens.shape.customProperties.length) {
    P();
    P('**Page-defined custom properties (`:root`):** ' + tokens.shape.customProperties.slice(0, 24).map((v) => code(v.name)).join(', '));
  }
  P();

  // ── 3. Typography
  P('## 3. Typography');
  P();
  P('| Role | Specimen | Family (stack) | Size / weight | Line-height · tracking | Colour |');
  P('| --- | --- | --- | --- | --- | --- |');
  for (const [k, r] of Object.entries(tokens.typography.roles)) P(`| ${code(k)} | ${md(trunc(r.sample, 42))} | ${md(r.primaryFamily)} — ${code(trunc(r.family.replace(/"/g, "'"), 70))} | ${r.size} / ${r.weight} | ${r.lineHeight} · ${r.letterSpacing}${r.textTransform !== 'none' ? ' · ' + r.textTransform : ''} | ${code(r.colorHex)}${r.colorAlpha < 0.999 ? ' α' + r.colorAlpha : ''} |`);
  P();
  P('**Family pairing:** display ' + code(tokens.typography.pairing.display || 'n/a') + ' + body ' + code(tokens.typography.pairing.body || 'n/a'));
  P();
  if (tokens.typography.loadedFonts.length) P('**document.fonts:** ' + tokens.typography.loadedFonts.map((f) => `${code(f.family)} ${f.weight} (${f.status})`).join(' · '));
  if (animations.fontFaces.length) P();
  if (animations.fontFaces.length) P('**@font-face:** ' + animations.fontFaces.map((f) => `${code(f.family)} ${f.weight} ${f.display ? '(' + f.display + ')' : ''} ← ${(f.sources || []).join(', ')}`).join(' · '));
  P();

  // ── 4. Shape, space, elevation
  P('## 4. Shape, spacing & elevation');
  P();
  P('- **Radii (by frequency):** ' + (tokens.shape.radii.slice(0, 8).map((r) => `${code(r.value)} ×${r.count}`).join(', ') || 'none — sharp corners everywhere'));
  P('- **Spacing values:** ' + (tokens.shape.spacingTop.slice(0, 12).map((s) => `${code(s.value)} ×${s.count}`).join(', ') || 'n/a'));
  if (tokens.shape.spacingStep) P(`- **Spacing step:** ${tokens.shape.spacingStep}px grid detected from the values above.`);
  P('- **Concentric radii check:** ' + (tokens.shape.concentric.pairsChecked ? `${tokens.shape.concentric.matches} of ${tokens.shape.concentric.pairsChecked} rounded parent→child pairs satisfy outer ≈ inner + padding + border` + (tokens.shape.concentric.samples.length ? ` (e.g. outer ${tokens.shape.concentric.samples[0].outer}px, inner ${tokens.shape.concentric.samples[0].inner}px, pad ${tokens.shape.concentric.samples[0].padding}px)` : '') : 'no rounded parent/child pairs with ≤24px padding found'));
  if (tokens.shape.shadows.length) P('- **Box / text shadows:** ' + tokens.shape.shadows.slice(0, 4).map((s) => code(trunc(s.value, 110)) + ` ×${s.count}`).join('; '));
  if (tokens.shape.backdropFilters.length) P('- **Backdrop filters:** ' + tokens.shape.backdropFilters.slice(0, 4).map((s) => `${code(s.value)} ×${s.count}`).join(', '));
  if (tokens.shape.grids.length) P('- **Grid column patterns (at 1440):** ' + tokens.shape.grids.slice(0, 5).map((g) => code(trunc(g.value, 70)) + ` ×${g.count}`).join('; '));
  if (tokens.shape.maxWidths.length) P('- **Container max-widths:** ' + tokens.shape.maxWidths.slice(0, 6).map((m) => `${code(m.value)} ×${m.count}`).join(', '));
  if (animations.cssSignals.gridDecls.length) {
    P('- **Declared grid-template-columns (CSSOM):** ' + [...new Set(animations.cssSignals.gridDecls.map((g) => g.value))].slice(0, 8).map((v) => code(v)).join(', '));
  }
  if (animations.cssSignals.cssVars.length) P('- **CSS custom properties in stylesheets:** ' + animations.cssSignals.cssVars.slice(0, 20).map((v) => code(v.name + ': ' + trunc(v.value, 30))).join(', '));
  P();

  // ── 5. Hover recipes
  P('## 5. Hover effects & recipes');
  P();
  P(`Methodology: ${hoverEffects.meta.methodology}`);
  P();
  P(`- Headless media check: \`(hover: hover)\` = **${hoverEffects.meta.hoverMediaQuery.hover}**, \`(pointer: fine)\` = **${hoverEffects.meta.hoverMediaQuery.pointerFine}**. ${hoverEffects.meta.hoverMediaQuery.note}`);
  P(`- Candidates discovered: ${hoverEffects.meta.candidatesDiscovered} · tested: ${hoverEffects.meta.tested} · changed: ${hoverEffects.meta.changed} (hover ${hoverEffects.meta.changedOnHover}, focus-visible ${hoverEffects.meta.changedOnFocusVisible}) · unchanged: ${hoverEffects.meta.unchanged}`);
  P(`- Classification counts: ${Object.entries(hoverEffects.meta.classificationCounts).map(([k, v]) => `${code(k)} ×${v}`).join(', ') || 'n/a'}`);
  P();
  if (!hoverEffects.effects.length) P('_No hover or focus-visible deltas were captured._');
  for (const e of hoverEffects.effects) {
    P(`### Hover #${e.effectNo} — "${md(trunc(e.text || e.tag || e.selector, 42))}" · ${code(e.selector)}`);
    P();
    P(`- **State tested:** ${e.state}${e.state === 'focus-visible' ? ' (mouse hover produced zero delta)' : ''} · **Effect:** ${e.effectTypes.map(code).join(' + ')} · **Pixel diff:** ${e.diffPct}% of crop (mean Δ ${e.meanDiff}) · **Transition:** ${e.transitions.length ? e.transitions.map((t) => `${code(t.property)} ${t.durationMs}ms ${t.delayMs ? t.delayMs + 'ms delay ' : ''}${code(t.easing)}`).join(', ') : 'none declared'} · **Section:** ${md(e.section || '')}`);
    P(`- **Crops:** ${code(e.screenshots.rest)} → ${code(e.screenshots.hover)}`);
    if (e.aside) P(`- **Note:** ${e.aside}`);
    P();
    const ds = e.deltas || {};
    const rows = [];
    for (const [sec, label] of [['style', 'element'], ['before', '::before'], ['after', '::after']]) {
      for (const [p, v] of Object.entries(ds[sec] || {})) rows.push({ sec: label, p, rest: v.rest, hover: v.hover });
    }
    if (rows.length) {
      P('| Part | Property | Rest | On ' + (e.state === 'focus-visible' ? 'focus-visible' : 'hover') + ' |');
      P('| --- | --- | --- | --- |');
      for (const r of rows) P(`| ${r.sec} | ${code(r.p)} | ${code(trunc(r.rest, 90))} | ${code(trunc(r.hover, 90))} |`);
      P();
    }
    if (e.recipe && e.recipe.css) {
      P('```css');
      P(e.recipe.css);
      P('```');
      P();
    }
  }
  if (hoverEffects.unchanged.length) {
    P('**Tested but unchanged (no hover or focus-visible delta):** ' + hoverEffects.unchanged.map((u) => `${code(u.selector)}${u.text ? ' "' + trunc(u.text, 22) + '"' : ''}`).join(', '));
    P();
  }

  // ── 6. Keyframes & runtime motion
  P('## 6. Animations & runtime motion');
  P();
  P('**Keyframes (CSSOM, verbatim):**');
  P();
  if (animations.keyframes.length) {
    for (const k of animations.keyframes) { P(`**${code('@keyframes ' + k.name)}** — source: ${code(k.source)}`); P('```css'); P(k.cssText); P('```'); P(); }
  } else P('_No @keyframes rules were readable (inline or cross-origin blocked)._');
  P();
  if (animations.webAnimations.length) {
    P('**document.getAnimations() at rest (top 14):**');
    P();
    P('| Type | Name | Target | Duration | Delay | Iterations | Easing | State |');
    P('| --- | --- | --- | --- | --- | --- | --- | --- |');
    for (const a of animations.webAnimations.slice(0, 14)) P(`| ${a.type} | ${code(a.name || '—')} | ${code(a.target || '—')}${a.targetText ? ' "' + md(trunc(a.targetText, 24)) + '"' : ''} | ${a.durationMs != null ? a.durationMs + 'ms' : '—'} | ${a.delayMs}ms | ${a.iterations} | ${code(a.easing || '—')} | ${a.playState} |`);
    P();
  }
  const inv = animations.inventory;
  P(`**Inventory:** ${inv.transitions.length} transitioned elements (sampled), ${inv.animations.length} animated, ${inv.willChange.length} will-change, ${inv.backdropFilter.length} backdrop-filter, ${inv.mixBlendMode.length} mix-blend-mode, ${inv.filters.length} filter, ${inv.clipPath.length} clip-path, ${inv.stickyFixed.length} sticky/fixed.`);
  P();
  if (inv.transitions.length) {
    P('| Transitioned element | text | property | duration | easing | delay |');
    P('| --- | --- | --- | --- | --- | --- |');
    for (const t of inv.transitions.slice(0, 14)) P(`| ${code(t.selector)} | ${md(trunc(t.text, 26))} | ${code(trunc(t.property, 50))} | ${t.duration} | ${code(trunc(t.easing, 60))} | ${t.delay} |`);
    P();
  }
  if (inv.stickyFixed.length) P('**Sticky / fixed layers:** ' + inv.stickyFixed.slice(0, 12).map((s) => `${code(s.selector)} (${s.position}${s.top && s.top !== 'auto' ? ', top ' + s.top : ''})`).join(' · '));
  if (inv.backdropFilter.length) P('**Backdrop filters:** ' + inv.backdropFilter.slice(0, 8).map((s) => `${code(s.selector)} ${code(s.value)}`).join(' · '));
  if (animations.customCursor.urlCursors.length || animations.customCursor.pointerCursorElements > 60) P('**Cursor:** html ' + code(animations.customCursor.html) + ', body ' + code(animations.customCursor.body) + (animations.customCursor.urlCursors.length ? `; custom url() cursors: ${animations.customCursor.urlCursors.map((c) => code(c.selector)).join(', ')}` : '') + `; ${animations.customCursor.pointerCursorElements} pointer-cursor elements`);
  P();

  // ── 7. Scroll choreography
  const sc = animations.scrollChoreography;
  P('## 7. Scroll choreography');
  P();
  P(`Scroll positions sampled (px): ${sc.scrollPositions.join(', ')}. Tracked ${sc.trackedCount} elements out of ${sc.candidateCount} motion candidates; **${sc.changedCount} change with scroll**.`);
  P();
  P('Summary: ' + Object.entries(sc.summary).map(([k, v]) => `${code(k)} ${v}`).join(' · '));
  P();
  P(`Scroll behaviour: html ${code(animations.scrollBehavior.htmlScrollBehavior)}, body ${code(animations.scrollBehavior.bodyScrollBehavior)}, snap ${code(animations.scrollBehavior.htmlSnap)}, html overflow-y ${code(animations.scrollBehavior.htmlOverflowY)}.`);
  P();
  if (sc.changed.length) {
    P('| Element | Classes | Opacity range | top range | Speed vs scroll | Sample transform start → end |');
    P('| --- | --- | --- | --- | --- | --- |');
    for (const e of sc.changed) {
      const s0 = e.series[0], s1 = e.series[e.series.length - 1];
      P(`| ${code(e.selector)}${e.text ? ' "' + md(trunc(e.text, 22)) + '"' : ''} | ${e.classes.map(code).join(' ')} | ${e.delta.opacityRange[0]} → ${e.delta.opacityRange[1]} | ${e.delta.topRange[0]} → ${e.delta.topRange[1]} | ${e.delta.speedVsScroll ?? '—'} | ${code(trunc(s0.t || 'none', 34))} → ${code(trunc(s1.t || 'none', 34))} |`);
    }
    P();
  }
  P('Static tracks (motion properties present but did not change across scroll samples): ' + (sc.static.length ? sc.static.slice(0, 16).map((s) => code(s.selector)).join(', ') : 'none'));
  P();

  // ── 8. Special surfaces
  P('## 8. Special surfaces — canvas, video, SVG, preloaders, libraries');
  P();
  P('- **Canvas:** ' + (animations.canvas.length ? animations.canvas.map((c) => `${code(c.selector)} ${c.w}×${c.h} buffer (${c.cssW}×${c.cssH} css) ${code(c.context)} at y=${c.docY}`).join('; ') : 'none'));
  P('- **Video:** ' + (animations.video.length ? animations.video.map((v) => `${code(v.selector)} ${v.src} autoplay=${v.autoplay} loop=${v.loop} muted=${v.muted} ${v.duration ? v.duration + 's' : ''} — ${v.scrubHint || (v.playing ? 'playing' : 'not playing')}`).join('; ') : 'none'));
  P('- **SVG:** ' + `${animations.svg.count} svgs · ${animations.svg.smilAnimations} SMIL elements · ${animations.svg.cssAnimatedSvg} CSS-animated svg nodes`);
  P('- **Preloader / overlay candidates in DOM (post-load):** ' + (animations.preloaders.length ? animations.preloaders.map((p) => `${code(p.selector)} (${p.display}, opacity ${p.opacity}${p.covers ? ', full-screen' : ''})`).join('; ') : 'none found'));
  P('- **Library / framework signatures:** ' + (animations.libraries.length ? animations.libraries.map((l) => `**${l.name}** — ${l.evidence} (${l.confidence})`).join('; ') : 'none detected'));
  P('- **Scripts:** ' + animations.resources.scripts.join(', '));
  P('- **Stylesheets:** ' + animations.stylesheets.map((s) => `${code(s.file)} ${s.accessible ? s.rules + ' rules' : 'BLOCKED (' + s.error + ')'}`).join('; '));
  P('- **Media queries seen:** ' + Object.keys(animations.mediaQueries).slice(0, 16).map(code).join(', '));
  P();

  // ── 9. Blueprint
  P('## 9. Section blueprint');
  P();
  P('| Kind | Label | Top (px) | Height (px) | CTAs | Headings | Media | Background | Layout |');
  P('| --- | --- | --- | --- | --- | --- | --- | --- | --- |');
  for (const s of blueprint.sections) P(`| ${s.kind} | ${md(trunc(s.label, 46))} | ${s.top} | ${s.height} | ${s.ctaCount} | ${s.headings.slice(0, 3).map((h) => md(trunc(h, 30))).join(' / ')} | ${s.mediaCount} | ${code(s.bg)} | ${md(trunc(s.layout, 44))} |`);
  P();
  P('**Heading hierarchy:** ' + blueprint.headings.slice(0, 40).map((h) => `h${h.level} ${md(trunc(h.text, 44))} (${h.fontSize})`).join(' · '));
  P();

  // ── 10. Audit
  P('## 10. Anti-slop & craft audit');
  P();
  P(`**${blueprint.audit.summary.passed} of ${blueprint.audit.summary.total} checks passed (${blueprint.audit.summary.score}%).**`);
  P();
  P('| Check | Result | Count | Evidence |');
  P('| --- | --- | --- | --- |');
  for (const f of blueprint.audit.flags) P(`| ${f.label} (${code(f.id)}) | ${f.pass ? 'PASS ✓' : 'FLAG ✗'} | ${f.count} | ${md(f.detail)} |`);
  P();
  for (const f of blueprint.audit.flags.filter((x) => !x.pass && x.samples.length)) {
    P(`**${f.label} — samples:**`);
    for (const s of f.samples) P(`- ${code(s.selector)} ${s.text ? '— ' + md(trunc(s.text, 70)) : ''}${s.meta ? ' · ' + md(s.meta) : ''}`);
    P();
  }
  P('**Info metrics:** ' + blueprint.audit.info.map((i) => `${i.label}: **${i.value}**${i.note ? ' (' + i.note + ')' : ''}`).join(' · '));
  P();

  // ── 11. Caveats
  P('## 11. Caveats & coverage');
  P();
  P(`- Headless Chromium. \`matchMedia('(hover: hover)')\` = ${meta.media.hover}; \`(pointer: fine)\` = ${meta.media.pointerFine}. On a desktop engine the hover-only @media rules apply, so hover captures are faithful; touch devices will not run them.`);
  P(`- CSSOM coverage: ${animations.cssSignals.accessibleRuleCount} rules read from ${animations.stylesheets.length} stylesheet(s); ${animations.cssSignals.blockedSheets} blocked by CORS (cross-origin stylesheets cannot be parsed, so keyframes/hover-rule audit may be partial for them).`);
  P(`- Hover capture is a single rest→settled snapshot after a real pointer move; multi-stage choreography (chained transitions, pointer-tracked tilt, JS-driven animation) is only partially visible. Elements hidden behind menus/hover-only drawers are not discovered.`);
  P('- Scroll choreography is sampled at ' + sc.scrollPositions.length + ' positions; smooth-scroll libraries (Lenis etc.) may interpolate between samples.');
  P(`- Console errors: ${meta.consoleErrors.total} raw, ${meta.consoleErrors.filtered.length} non-host kept${meta.consoleErrors.filtered.length ? ': ' + meta.consoleErrors.filtered.slice(0, 4).map((e) => md(trunc(e, 100))).join(' | ') : ' (CodeSandbox host phishing-API noise filtered)'}. Page errors: ${meta.pageErrors.length}.`);
  for (const n of meta.notes) P(`- Note: ${n}`);
  if (meta.mobile && meta.mobile.captured) {
    for (const k of ['mobile-hero', 'landscape-hero']) if (meta.mobile[k]) P(`- ${k}: ${meta.mobile[k].viewport.width}×${meta.mobile[k].viewport.height}, page height ${meta.mobile[k].scrollHeight}px, horizontal overflow ${meta.mobile[k].overflowX}px, hover media ${meta.mobile[k].hoverMedia}, pointer coarse ${meta.mobile[k].pointerCoarse}.`);
  }
  P();

  // ── 12. Rebuild prompt
  P('## 12. Copy-ready original-rebrand rebuild prompt');
  P();
  P('Paste this into any build agent together with `tokens.css` and the hover recipes above:');
  P();
  P('~~~~text');
  P(REBUILD_PROMPT(spec));
  P('~~~~');
  P();

  // Appendix tokens.css
  P('## Appendix — generated `tokens.css`');
  P();
  P('```css');
  P(tokensCss.trimEnd());
  P('```');
  P();

  const reportMd = L.join('\n');
  fs.writeFileSync(path.join(outDir, 'REPORT.md'), reportMd);
  fs.writeFileSync(path.join(outDir, 'REBUILD-PROMPT.txt'), REBUILD_PROMPT(spec));
  return { reportMd, rebuildPrompt: REBUILD_PROMPT(spec) };
}

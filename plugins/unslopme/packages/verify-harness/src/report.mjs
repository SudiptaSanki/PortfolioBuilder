/**
 * Report shaping and terminal formatting.
 *
 * The same report object drives the human summary and the `--json` output, so
 * an agent, IDE or CI bot can parse exactly what a person reads.
 */

export const STATUS_ICON = { pass: '✔', fail: '✖', warn: '⚠', skip: '·' };

export const FIX_HINTS = {
  'horizontal-overflow':
    'Remove fixed widths wider than the viewport. Use max-width:100%, min-width:0 on flex/grid children, and clip decorative layers with overflow-x:clip.',
  'console-errors':
    'Open DevTools → Console and fix the first error; later errors are usually cascades of it.',
  'page-errors':
    'An uncaught exception stopped a script. Wrap the failing entry point in try/catch and fix the null/undefined access it reports.',
  'broken-images':
    'Check every src path, make sure the asset is in the build output, and add width/height plus a meaningful alt.',
  'empty-svg':
    'Every <svg> needs visible geometry (path, circle, rect, use…) or text. Remove decorative wrappers that render nothing.',
  'failed-requests':
    'A same-origin asset or API call failed. Fix the path or the endpoint, or remove the request.',
  'clipped-controls':
    'Let controls size to their content: min-width:max-content, remove overflow:hidden, and check padding against fixed widths.',
  'dead-controls':
    'Wire the control to a handler, an href, or an aria state change — or delete it. A button that does nothing erodes trust.',
  'modal-escape':
    'Handle Escape inside dialogs/drawers, move focus in on open, restore it on close, and set aria-modal + inert on the page behind.',
  'reduced-motion':
    'Wrap animations and transitions in @media (prefers-reduced-motion: no-preference) so reducing motion is actually respected.',
  'canvas-motion':
    'Gate the requestAnimationFrame loop on matchMedia("(prefers-reduced-motion: reduce)") and draw one static frame instead of looping.',
  'hover-delta':
    'Give every button, link and card a visible :hover and :focus-visible change — fill, border, transform, shadow or underline — not just cursor:pointer.',
  'touch-targets':
    'Give every button, tab, icon link, input and summary a 44×44px minimum hit area (min-height/min-width or padding on one axis); measure the label wrapper for checkboxes.',
  'hover-media-query':
    'Wrap every :hover block in @media (hover: hover) { … } and keep :focus-visible outside the media query.',
  'ease-in-transition':
    'Use ease-out or a spring (cubic-bezier(.22,1,.36,1)) for opens, and start from scale(0.96) with opacity instead of scale(0).',
  'dialog-overscroll':
    'Add overscroll-behavior: contain to every scrollable dialog, drawer, menu and side panel.',
  'active-feedback':
    'Give every interactive control a visible :active state — a 1–2px press translate, darker fill, scale(.98) or shadow drop — so a press feels answered.',
  'transition-timing':
    'Keep UI state transitions at or under 700ms (and delays under 250ms): 150–300ms for hovers and presses, 250–450ms for sheets and larger moves; save longer choreography for one orchestrated moment.',
  'layout-shift':
    'Reserve space before late content arrives: set width/height on images, min-height on streamed panels, and load nothing that pushes the reading column.',
  'streaming-container':
    'Give a live or streamed container min-height, aspect-ratio or contain-intrinsic-size so tokens arriving after paint do not move the page.',
  'contrast':
    'Raise text/background contrast to WCAG AA: 4.5:1 for normal text, 3:1 for large text.',
  'document-structure':
    'Use exactly one <h1>, keep heading levels sequential, add a <main> landmark, and set <html lang> plus a page title.',
  'focus-visible':
    'Give every interactive element a :focus-visible outline; never leave outline:none without a replacement.',
  'page-load': 'The page did not load in headless Chromium. Check the URL, the server output, and any blocking script.',
  'engine': 'Install Playwright or Puppeteer, or pass --engine/--executable so the harness can find a browser.'
};

export function createCheck({ id, title, status, severity = 'error', message = '', details = null }) {
  return { id, title, status, severity, message, details };
}

export function countChecks(report) {
  let errors = 0;
  let warnings = 0;
  let passes = 0;
  let checks = 0;
  for (const viewport of report.viewports) {
    for (const check of viewport.checks) {
      checks += 1;
      if (check.status === 'fail') errors += 1;
      else if (check.status === 'warn') warnings += 1;
      else if (check.status === 'pass') passes += 1;
    }
  }
  return { errors, warnings, passes, checks };
}

export function failedEntries(report) {
  const out = [];
  for (const viewport of report.viewports) {
    for (const check of viewport.checks) {
      if (check.status === 'fail' || check.status === 'warn') {
        out.push({ viewport: viewport.name, size: `${viewport.width}×${viewport.height}`, ...check });
      }
    }
  }
  return out;
}

function truncate(text, length = 110) {
  const s = String(text || '').replace(/\s+/g, ' ').trim();
  return s.length > length ? s.slice(0, length - 1) + '…' : s;
}

function pad(text, width) {
  const s = String(text);
  return s.length >= width ? s : s + ' '.repeat(width - s.length);
}

function checkDetailLines(check, indent) {
  const lines = [];
  const pad = indent + '    ';
  const details = check.details || {};
  if (details.offenders) {
    for (const offender of details.offenders.slice(0, 4)) {
      lines.push(`${pad}· ${offender.selector} — ${offender.width}px wide, ${offender.over}px past the edge`);
    }
  }
  if (details.images) {
    for (const image of details.images.slice(0, 4)) {
      lines.push(`${pad}· ${image.src || '(no src)'} — ${image.selector}`);
    }
  }
  if (details.svgs) {
    for (const svg of details.svgs.slice(0, 4)) {
      lines.push(`${pad}· ${svg.selector} — ${svg.width}×${svg.height}, no geometry`);
    }
  }
  if (details.controls) {
    for (const control of details.controls.slice(0, 5)) {
      lines.push(`${pad}· ${control.kind} “${truncate(control.label, 40)}” — ${control.reason}`);
    }
  }
  if (details.escape) {
    for (const esc of details.escape.slice(0, 4)) {
      lines.push(`${pad}· ${esc.overlay} — Escape did not close it`);
    }
  }
  if (details.violations) {
    for (const v of details.violations.slice(0, 4)) {
      lines.push(
        `${pad}· “${truncate(v.text, 36)}” ${v.ratio}:1 (needs ${v.required}:1) — ${v.selector}`
      );
    }
  }
  if (details.focus) {
    for (const stop of details.focus.slice(0, 4)) {
      lines.push(`${pad}· ${stop.tag}${stop.id ? '#' + stop.id : ''} “${truncate(stop.label, 30)}” has no visible focus ring`);
    }
  }
  if (details.console) {
    for (const entry of details.console.slice(0, 4)) {
      lines.push(`${pad}· ${truncate(entry.text || entry.message, 100)}`);
    }
  }
  if (details.requests) {
    for (const request of details.requests.slice(0, 4)) {
      lines.push(`${pad}· ${request.status || request.error || 'failed'} ${truncate(request.url, 90)}`);
    }
  }
  if (details.clipped) {
    for (const item of details.clipped.slice(0, 4)) {
      lines.push(`${pad}· “${truncate(item.label, 40)}” clips ${item.overflow}px — ${item.selector}`);
    }
  }
  if (details.headings) {
    lines.push(`${pad}· headings: ${details.headings}`);
  }
  if (details.motion) {
    for (const sample of details.motion.slice(0, 4)) {
      lines.push(`${pad}· ${sample.selector || 'document'} — ${sample.name}`);
    }
  }
  if (details.shifts) {
    for (const shift of details.shifts.slice(0, 4)) {
      lines.push(`${pad}· shift ${shift.value}${shift.sources && shift.sources.length ? ` — ${shift.sources.join(', ')}` : ''}`);
    }
  }
  if (details.streams) {
    for (const stream of details.streams.slice(0, 4)) {
      lines.push(`${pad}· ${stream.selector} — ${stream.height}px tall, no reserved height or containment`);
    }
  }
  return lines;
}

export function formatHuman(report, options = {}) {
  const quiet = !!options.quiet;
  const lines = [];
  const title = options.color === false ? 'UnslopMe Verify' : 'UnslopMe Verify';
  const counts = countChecks(report);

  if (!quiet) {
    lines.push(`${title} · ${report.target.url}`);
    lines.push(
      `engine ${report.engine.name}@${report.engine.version} · node ${report.node} · ${report.viewports.length} viewport${report.viewports.length === 1 ? '' : 's'} · ${(report.durationMs / 1000).toFixed(1)}s`
    );
    lines.push('─'.repeat(78));

    for (const viewport of report.viewports) {
      const errors = viewport.checks.filter((c) => c.status === 'fail').length;
      const warnings = viewport.checks.filter((c) => c.status === 'warn').length;
      const badge = errors ? `FAIL ${errors}` : warnings ? `WARN ${warnings}` : 'PASS';
      lines.push(`${viewport.name} ${viewport.width}×${viewport.height}  ${'.'.repeat(Math.max(2, 26 - viewport.name.length))} ${badge}`);
      for (const check of viewport.checks) {
        const icon = STATUS_ICON[check.status] || '·';
        lines.push(`  ${icon} ${pad(check.id, 22)} ${truncate(check.message, 92)}`);
        if (check.status === 'fail' || check.status === 'warn') {
          lines.push(...checkDetailLines(check, '  '));
        }
      }
      lines.push('');
    }
    lines.push('─'.repeat(78));
  }

  const verdict = counts.errors === 0 && (!report.strict || counts.warnings === 0) ? 'PASS' : 'FAIL';
  lines.push(
    `Result: ${verdict} — ${counts.errors} error${counts.errors === 1 ? '' : 's'}, ${counts.warnings} warning${counts.warnings === 1 ? '' : 's'}, ${counts.checks} checks`
  );

  if (!quiet && verdict === 'FAIL') {
    const ids = [...new Set(failedEntries(report).filter((f) => f.status === 'fail').map((f) => f.id))];
    if (ids.length) {
      lines.push('');
      lines.push('Fix hints:');
      for (const id of ids) {
        if (FIX_HINTS[id]) lines.push(`  ${pad(id, 22)} ${FIX_HINTS[id]}`);
      }
    }
  }

  return lines.join('\n');
}

export function formatJson(report) {
  return JSON.stringify(report, null, 2);
}

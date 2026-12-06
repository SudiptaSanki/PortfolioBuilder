/**
 * Code generators. Every string here is a real, pasteable artifact:
 * CSS linear(), WAAPI, Motion config, and an SVG path.
 */

import { compact } from './motion.js';

const DASH = '—';

function springHeader(params) {
  return `/* spring · k ${params.stiffness} · c ${compact(params.damping, 1)} · m ${compact(params.mass, 2)} · v0 ${compact(params.velocity, 1)} */`;
}

function bezierArgs(params) {
  return [params.x1, params.y1, params.x2, params.y2].map((v) => compact(v, 2)).join(', ');
}

function cssStops(stops, indent = '    ', perLine = 4) {
  const lines = [];
  for (let i = 0; i < stops.length; i += perLine) {
    lines.push(indent + stops.slice(i, i + perLine).join(', '));
  }
  return lines.join(',\n');
}

/** Split a long JS string literal at ", " boundaries into concat chunks. */
function jsChunks(full, indent = '  ', width = 44) {
  const parts = full.split(', ');
  const chunks = [];
  let cur = parts[0];
  for (let i = 1; i < parts.length; i += 1) {
    const piece = `, ${parts[i]}`;
    if (cur.length + piece.length > width && chunks.length < 40) {
      chunks.push(`${cur}, `);
      cur = parts[i];
    } else {
      cur += piece;
    }
  }
  chunks.push(cur);
  if (chunks.length === 1) return `${indent}'${cur}'`;
  return chunks
    .map((c, i) => `${indent}'${c}'${i === chunks.length - 1 ? '' : ' +'}`)
    .join('\n');
}

function svgPathData(values, perLine = 3) {
  const pts = [];
  const n = values.length - 1;
  for (let i = 0; i <= n; i += 1) {
    const x = (i / n) * 100;
    const y = (1 - values[i]) * 100;
    pts.push(`${i === 0 ? 'M' : 'L'}${compact(x, 1)} ${compact(y, 1)}`);
  }
  const lines = [];
  for (let i = 0; i < pts.length; i += perLine) lines.push(pts.slice(i, i + perLine).join(' '));
  return lines.join('\n       ');
}

export function buildExport(tab, model, stops) {
  const p = model.params;
  const ms = model.duration;
  const peak = model.peak ?? 1;
  const spring = model.kind === 'spring';

  if (tab === 'css') {
    if (spring) {
      const easing = `linear(\n${cssStops(stops)}\n  )`;
      return {
        format: 'linear(...)',
        meta: `${stops.length} stops`,
        code: [
          springHeader(p),
          `/* settles in ${ms} ms · ${peak > 1.0005 ? `peak ${compact(peak, 3)}` : 'no overshoot'} */`,
          '',
          '.toast {',
          `  transition: transform ${ms}ms ${easing};`,
          '}',
        ].join('\n'),
        note: `Sampled at ${Math.round(ms / (stops.length - 1))} ms steps; the last stop lands exactly on 1.`,
        compat: 'linear() · Chrome 113+ · Safari 17.2+ · Firefox 112+',
      };
    }
    return {
      format: 'cubic-bezier(...)',
      meta: '4 points',
      code: [
        `/* cubic-bezier(${bezierArgs(p)}) · ${ms} ms */`,
        peak > 1.0005 ? `/* peak y ${compact(peak, 3)} — above the target */` : '/* never leaves the 0–1 band */',
        '',
        '.panel {',
        `  transition: transform ${ms}ms`,
        `    cubic-bezier(${bezierArgs(p)});`,
        '}',
      ].join('\n'),
      note: `Native cubic-bezier() — no sampling. x1 and x2 stay inside 0–1; y may leave the box for overshoot.`,
      compat: 'cubic-bezier() · every modern browser',
    };
  }

  if (tab === 'waapi') {
    const easingDecl = spring
      ? `const easing =\n${jsChunks(`linear(${stops.join(', ')})`)};`
      : `const easing = 'cubic-bezier(${bezierArgs(p)})';`;
    return {
      format: 'element.animate()',
      meta: spring ? `${ms} ms · linear()` : `${ms} ms`,
      code: [
        spring ? `// spring · k ${p.stiffness} / c ${compact(p.damping, 1)} / m ${compact(p.mass, 2)} / v0 ${compact(p.velocity, 1)}` : `// cubic-bezier · ${ms} ms`,
        easingDecl,
        '',
        'element.animate(',
        '  [',
        "    { transform: 'translateX(0px)' },",
        "    { transform: 'translateX(240px)' }",
        '  ],',
        `  { duration: ${ms}, easing, fill: 'both' }`,
        ');',
      ].join('\n'),
      note: "duration is in milliseconds; fill: 'both' holds the end pose. Scrub with animation.currentTime.",
      compat: 'Element.animate() · all evergreen browsers',
    };
  }

  if (tab === 'motion') {
    if (spring) {
      return {
        format: 'transition.spring',
        meta: `${p.stiffness} / ${compact(p.damping, 1)} / ${compact(p.mass, 2)}`,
        code: [
          '// Motion / Framer Motion',
          '<motion.div',
          '  initial={{ x: 0 }}',
          '  animate={{ x: 240 }}',
          '  transition={{',
          "    type: 'spring',",
          `    stiffness: ${p.stiffness},`,
          `    damping: ${compact(p.damping, 1)},`,
          `    mass: ${compact(p.mass, 2)},`,
          `    velocity: ${compact(p.velocity, 1)},`,
          '    restDelta: 0.001',
          '  }}',
          '/>',
        ].join('\n'),
        note: 'Motion solves the spring itself, so it ignores the CSS duration. velocity is in target units per second.',
        compat: 'Motion 11+ · motion/react',
      };
    }
    return {
      format: 'transition.ease',
      meta: `${compact(ms / 1000, 2)} s`,
      code: [
        '// Motion / Framer Motion',
        '<motion.div',
        '  initial={{ x: 0 }}',
        '  animate={{ x: 240 }}',
        '  transition={{',
        `    duration: ${compact(ms / 1000, 2)},`,
        `    ease: [${bezierArgs(p)}]`,
        '  }}',
        '/>',
      ].join('\n'),
      note: 'Motion accepts the four bezier values as an array. Duration is in seconds here.',
      compat: 'Motion 11+ · motion/react',
    };
  }

  // SVG
  if (spring) {
    return {
      format: 'path d',
      meta: '0–100 box',
      code: [
        `<!-- spring response · ${ms} ms${peak > 1.0005 ? ` · peak ${compact(peak, 3)} (above the box)` : ''} -->`,
        '<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">',
        '  <path',
        `    d="${svgPathData(stops)}"`,
        '    stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
        '</svg>',
      ].join('\n'),
      note: spring && peak > 1.0005
        ? 'Normalised 0–100 box, y down. The response rises above 1, so widen the viewBox (for example 0 -20 100 120) to keep the overshoot visible.'
        : 'Normalised 0–100 box, y measured down. Swap currentColor for any stroke colour.',
      compat: 'SVG 1.1 · viewBox 0 0 100 100',
    };
  }

  return {
    format: 'path d',
    meta: '0–100 box',
    code: [
      `<!-- cubic-bezier(${bezierArgs(p)}) · ${ms} ms -->`,
      '<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">',
      `  <path d="M0 100 C ${compact(p.x1 * 100, 1)} ${compact((1 - p.y1) * 100, 1)}, ${compact(p.x2 * 100, 1)} ${compact((1 - p.y2) * 100, 1)}, 100 0"`,
      '        stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
      '</svg>',
    ].join('\n'),
    note: 'Control points in a 0–100 box, y measured down. Points with y above 1 land above the top edge.',
    compat: 'SVG 1.1 · viewBox 0 0 100 100',
  };
}

export function traceRows(model, stops, summary) {
  const peak = summary.max;
  const dip = summary.min;
  if (model.kind === 'spring') {
    return [
      ['Settle time', `${model.duration} ms`],
      ['Overshoot', `${(summary.overshoot * 100).toFixed(1)}%`],
      ['Damping ζ', model.zeta.toFixed(3)],
      ['Frequency', `${(model.w0 / (2 * Math.PI)).toFixed(2)} Hz`],
      ['Peak value', compact(peak, 3)],
    ];
  }
  const p = model.params;
  return [
    ['Duration', `${model.duration} ms`],
    ['Peak y', compact(peak, 3)],
    ['Dip y', compact(dip, 3)],
    ['Handles', `${compact(p.x1, 2)} / ${compact(p.y1, 2)} · ${compact(p.x2, 2)} / ${compact(p.y2, 2)}`],
    ['Path points', `${stops.length}`],
  ];
}

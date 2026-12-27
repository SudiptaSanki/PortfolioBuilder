/**
 * Minimal argument parser. Zero dependencies, strict about unknown options so
 * a typo cannot silently change what gets audited.
 */

export class UsageError extends Error {
  constructor(message, hint) {
    super(message);
    this.name = 'UsageError';
    this.exitCode = 2;
    this.hint = hint || null;
  }
}

const BOOLEAN = new Set([
  'help',
  'version',
  'json',
  'verbose',
  'quiet',
  'force',
  'dry-run',
  'fix',
  'write',
  'list',
  'css',
  'html',
  'design',
  'copy',
  'craft',
  'security',
  'palette',
  'hero',
  'color',
  'recommend',
  'practices',
]);

const STRING = new Set([
  'target',
  'dir',
  'format',
  'output',
  'harmony',
  'seed',
  'mode',
  'part',
  'need',
  'framework',
  'query',
]);

const NUMBER = new Set(['threshold', 'max-findings', 'max-files', 'limit']);

const LIST = new Set(['only', 'ignore']);

const OPTIONAL_STRING = new Set(['pick', 'curated']);

const SHORT = { h: 'help', v: 'version', j: 'json', q: 'quiet' };

function toNumber(name, value) {
  const number = Number(value);
  if (!Number.isFinite(number)) throw new UsageError(`--${name} needs a number, got "${value}".`);
  return number;
}

/**
 * Parse process argv (without node and script).
 *
 * @param {string[]} argv
 * @returns {{command: string|null, args: string[], flags: Record<string, any>, errors: string[]}}
 */
export function parseArgs(argv) {
  const flags = {};
  const args = [];
  const errors = [];
  let index = 0;

  const setFlag = (name, value) => {
    if (LIST.has(name)) {
      const existing = flags[name] || [];
      flags[name] = existing.concat(String(value).split(',').map((part) => part.trim()).filter(Boolean));
    } else {
      flags[name] = value;
    }
  };

  while (index < argv.length) {
    const token = argv[index];

    if (token === '--') {
      args.push(...argv.slice(index + 1));
      break;
    }

    if (token.startsWith('--')) {
      const body = token.slice(2);
      const eq = body.indexOf('=');
      const name = eq === -1 ? body : body.slice(0, eq);
      const inline = eq === -1 ? undefined : body.slice(eq + 1);

      if (name.startsWith('no-')) {
        const base = name.slice(3);
        if (BOOLEAN.has(base)) {
          flags[base] = false;
          index += 1;
          continue;
        }
        errors.push(`Unknown option --${name}.`);
        index += 1;
        continue;
      }

      if (BOOLEAN.has(name)) {
        if (inline !== undefined) {
          if (inline === 'false' || inline === '0') flags[name] = false;
          else if (inline === 'true' || inline === '1') flags[name] = true;
          else errors.push(`--${name} is a switch and does not take "${inline}".`);
        } else {
          flags[name] = true;
        }
        index += 1;
        continue;
      }

      if (OPTIONAL_STRING.has(name)) {
        if (inline !== undefined) {
          flags[name] = inline;
        } else if (argv[index + 1] && !argv[index + 1].startsWith('-')) {
          flags[name] = argv[index + 1];
          index += 1;
        } else {
          flags[name] = true;
        }
        index += 1;
        continue;
      }

      if (STRING.has(name) || NUMBER.has(name) || LIST.has(name)) {
        let value = inline;
        if (value === undefined) {
          const next = argv[index + 1];
          if (next === undefined || next.startsWith('-')) {
            errors.push(`--${name} needs a value.`);
            index += 1;
            continue;
          }
          value = next;
          index += 1;
        }
        if (NUMBER.has(name)) {
          setFlag(name, toNumber(name, value));
        } else {
          setFlag(name, value);
        }
        index += 1;
        continue;
      }

      errors.push(`Unknown option --${name}.`);
      index += 1;
      continue;
    }

    if (token.startsWith('-') && token.length > 1) {
      const letters = token.slice(1).split('');
      for (const letter of letters) {
        const name = SHORT[letter];
        if (!name) {
          errors.push(`Unknown option -${letter}.`);
          continue;
        }
        flags[name] = true;
      }
      index += 1;
      continue;
    }

    args.push(token);
    index += 1;
  }

  const [command = null, ...rest] = args;
  return { command, args: rest, flags, errors };
}

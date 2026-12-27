/**
 * Programmatic CLI API for tests, bots, and editor integrations.
 *
 * @example
 * import { audit } from '@unslopme/cli';
 * const report = await audit('./dist');
 */

import { loadCore } from './core.js';

export { run } from './run.js';
export { loadConfig } from './config.js';

/** Load the core module once. */
export function getCore() {
  return loadCore();
}

/** Audit a target without going through argv. */
export async function audit(target, options = {}) {
  const core = await loadCore();
  return core.auditProject(target, options);
}

/** Audit a block of prose without going through argv. */
export async function auditCopy(text, options = {}) {
  const core = await loadCore();
  return core.auditCopy(text, options);
}

/**
 * generate-catalog.js
 * Backward-compatible entrypoint delegating directly to the centralized
 * Portfolio Builder registry compiler (scripts/build-registry.js).
 */

const { buildRegistry } = require('./build-registry');

const checkOnly = process.argv.includes('--check');
const res = buildRegistry({ checkOnly });
if (!res.ok) process.exit(1);

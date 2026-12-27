#!/usr/bin/env node
/**
 * UnslopMe CLI.
 */

import { run } from '../src/run.js';

process.stdout.on('error', (error) => {
  if (error.code === 'EPIPE') process.exit(0);
  throw error;
});

try {
  const code = await run(process.argv.slice(2));
  process.exitCode = code;
} catch (error) {
  process.stderr.write(`error: ${error.message}\n`);
  process.exitCode = 3;
}

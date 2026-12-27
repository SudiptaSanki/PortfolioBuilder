/**
 * Project configuration: `.unslopme.json`.
 *
 * A config file is optional. When present it supplies defaults for the audit
 * threshold, ignore patterns, and output format; command line flags always win.
 */

import { promises as fs } from 'node:fs';
import path from 'node:path';

export const CONFIG_FILENAME = '.unslopme.json';

const KNOWN_KEYS = new Set(['threshold', 'format', 'ignore', 'ignoreDirs', 'maxFiles', 'maxFileSize', 'copy', 'craft', 'design', 'security', 'palette', 'hero']);

/**
 * Find and read the nearest config file.
 * @param {string} startDir
 * @returns {Promise<{config: object, path: string|null, warnings: string[]}>}
 */
export async function loadConfig(startDir = process.cwd()) {
  const warnings = [];
  let directory = path.resolve(startDir);
  for (let depth = 0; depth < 6; depth += 1) {
    const candidate = path.join(directory, CONFIG_FILENAME);
    try {
      const raw = await fs.readFile(candidate, 'utf8');
      let config;
      try {
        config = JSON.parse(raw);
      } catch (error) {
        warnings.push(`${candidate} is not valid JSON: ${error.message}`);
        return { config: {}, path: null, warnings };
      }
      if (!config || typeof config !== 'object' || Array.isArray(config)) {
        warnings.push(`${candidate} must contain a JSON object.`);
        return { config: {}, path: null, warnings };
      }
      for (const key of Object.keys(config)) {
        if (!KNOWN_KEYS.has(key)) warnings.push(`${candidate}: unknown key "${key}" is ignored.`);
      }
      if ('threshold' in config && !Number.isFinite(config.threshold)) {
        warnings.push(`${candidate}: threshold must be a number.`);
        delete config.threshold;
      }
      if ('ignore' in config && !Array.isArray(config.ignore)) {
        warnings.push(`${candidate}: ignore must be an array of strings.`);
        delete config.ignore;
      }
      if ('ignoreDirs' in config && !Array.isArray(config.ignoreDirs)) {
        warnings.push(`${candidate}: ignoreDirs must be an array of strings.`);
        delete config.ignoreDirs;
      }
      return { config, path: candidate, warnings };
    } catch (error) {
      if (error.code !== 'ENOENT') {
        warnings.push(`Could not read ${candidate}: ${error.message}`);
      }
    }
    const parent = path.dirname(directory);
    if (parent === directory) break;
    directory = parent;
  }
  return { config: {}, path: null, warnings };
}

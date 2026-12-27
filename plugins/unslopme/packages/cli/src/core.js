/**
 * Resolve the core package.
 *
 * In the monorepo and in tests the package is imported by relative path; when
 * installed from npm the `@unslopme/core` dependency resolves normally.
 */

let cached = null;

export function loadCore() {
  if (!cached) {
    cached = (async () => {
      try {
        return await import('@unslopme/core');
      } catch (error) {
        if (error?.code !== 'ERR_MODULE_NOT_FOUND') throw error;
        return import('../../core/index.js');
      }
    })();
  }
  return cached;
}

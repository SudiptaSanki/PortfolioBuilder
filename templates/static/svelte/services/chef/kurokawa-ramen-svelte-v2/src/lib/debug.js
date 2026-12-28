// Tiny debug aggregator so the Playwright harness can read real component state
// from window.__kurokawa.snapshot() without coupling to private DOM internals.
const parts = new Map();

function ensure() {
  if (typeof window === 'undefined') return;
  if (!window.__kurokawa) window.__kurokawa = {};
  if (!window.__kurokawa.snapshot) {
    window.__kurokawa.snapshot = () => Object.assign({}, ...[...parts.values()].map((fn) => fn()));
  }
}

export function registerDebug(key, fn) {
  parts.set(key, fn);
  ensure();
  return () => {
    parts.delete(key);
  };
}

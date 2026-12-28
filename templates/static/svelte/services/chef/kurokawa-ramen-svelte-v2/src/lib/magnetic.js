// Svelte 5 attachment: a restrained magnetic pull for primary buttons and nav links.
// Re-implemented from the pointer-spring idea in component-packs/2026-12-05-portfolio-motion-effects
// (effect 08, follow-text). The pack itself was read only and left untouched; this is a tiny
// 40-line attachment with no per-letter DOM and no ribbon.
// Only runs on fine, hover-capable pointers and never under prefers-reduced-motion.
export function magnetic(strength = 0.18, maxPull = 5) {
  return (node) => {
    if (typeof window === 'undefined') return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!fine.matches || reduced.matches) return;

    let rect = null;

    const enter = () => {
      rect = node.getBoundingClientRect();
    };

    const move = (ev) => {
      if (!rect) rect = node.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = Math.max(-maxPull, Math.min(maxPull, (ev.clientX - cx) * strength));
      const dy = Math.max(-maxPull, Math.min(maxPull, (ev.clientY - cy) * strength));
      node.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
    };

    const leave = () => {
      rect = null;
      node.style.transform = '';
    };

    node.addEventListener('pointerenter', enter);
    node.addEventListener('pointermove', move);
    node.addEventListener('pointerleave', leave);
    node.addEventListener('blur', leave);

    return () => {
      node.removeEventListener('pointerenter', enter);
      node.removeEventListener('pointermove', move);
      node.removeEventListener('pointerleave', leave);
      node.removeEventListener('blur', leave);
      node.style.transform = '';
    };
  };
}

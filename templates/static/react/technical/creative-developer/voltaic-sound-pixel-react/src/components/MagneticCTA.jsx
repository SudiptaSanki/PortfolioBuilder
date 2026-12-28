import { useRef } from 'react';

/* Restrained magnetic pull for one primary CTA (concept adapted read-only from
   magnetic-cord-anchor / magnetic-brass-dial in the component packs).
   Pointer-capable, motion-allowed devices only; keyboard focus never moves. */
export default function MagneticCTA({ children, className = '', href, onClick, ...rest }) {
  const wrapRef = useRef(null);
  const btnRef = useRef(null);

  const canPull = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const onMove = (e) => {
    if (!canPull()) return;
    const wrap = wrapRef.current;
    const btn = btnRef.current;
    if (!wrap || !btn) return;
    const r = wrap.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    btn.style.transform = `translate3d(${Math.max(-1, Math.min(1, dx)) * 6}px, ${Math.max(-1, Math.min(1, dy)) * 4}px, 0)`;
  };

  const onLeave = () => {
    const btn = btnRef.current;
    if (btn) btn.style.transform = 'translate3d(0, 0, 0)';
  };

  if (href) {
    return (
      <span className="magnetic-wrap" ref={wrapRef} onPointerMove={onMove} onPointerLeave={onLeave}>
        <a ref={btnRef} href={href} className={className} onClick={onClick} {...rest}>
          {children}
        </a>
      </span>
    );
  }
  return (
    <span className="magnetic-wrap" ref={wrapRef} onPointerMove={onMove} onPointerLeave={onLeave}>
      <button ref={btnRef} type="button" className={className} onClick={onClick} {...rest}>
        {children}
      </button>
    </span>
  );
}

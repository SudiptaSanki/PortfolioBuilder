import React, { useEffect, useRef, useState } from 'react';

// Paints a Canvas-2D artwork only as it approaches the viewport, so the hero
// stays light. Returns a data URL through `getSrc` (cached in art.js).
export default function LazyArt({ getSrc, depKey, alt }) {
  const hostRef = useRef(null);
  const getSrcRef = useRef(getSrc);
  getSrcRef.current = getSrc;
  const [src, setSrc] = useState(null);

  useEffect(() => {
    setSrc(null);
    const host = hostRef.current;
    if (!host) return undefined;
    let cancelled = false;
    let timer = 0;
    let idleId = 0;

    const load = () => {
      if (cancelled) return;
      const run = () => {
        if (cancelled) return;
        try {
          setSrc(getSrcRef.current());
        } catch (e) {
          // leave the painted wash in place rather than breaking the section
        }
      };
      if (typeof window.requestIdleCallback === 'function') {
        idleId = window.requestIdleCallback(run, { timeout: 420 });
      } else {
        timer = window.setTimeout(run, 30);
      }
    };

    if (typeof IntersectionObserver === 'undefined') {
      load();
      return () => {
        cancelled = true;
        if (timer) clearTimeout(timer);
        if (idleId && window.cancelIdleCallback) window.cancelIdleCallback(idleId);
      };
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          io.disconnect();
          load();
        }
      },
      { rootMargin: '760px 0px' }
    );
    io.observe(host);

    return () => {
      cancelled = true;
      io.disconnect();
      if (timer) clearTimeout(timer);
      if (idleId && window.cancelIdleCallback) window.cancelIdleCallback(idleId);
    };
  }, [depKey]);

  return (
    <span ref={hostRef} className={`lazy-art${src ? ' is-ready' : ''}`}>
      {src ? (
        <img src={src} alt={alt} draggable="false" />
      ) : (
        <span className="art-wash" aria-hidden="true" />
      )}
    </span>
  );
}

'use client';

import { useEffect, useState } from 'react';

/**
 * Hairline frame — a single 1px silver-lavender tracking frame with subtle corner ticks,
 * two small node squares and one slow pulse ring. Two depth layers drift gently with the pointer.
 */
export default function HairlineFrame() {
  // On tall narrow screens anchor the frame's left edge and ticks in view instead of slicing the centre.
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 720px) and (orientation: portrait)');
    const sync = () => setNarrow(mq.matches);
    sync();
    if (mq.addEventListener) mq.addEventListener('change', sync);
    else mq.addListener(sync);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', sync);
      else mq.removeListener(sync);
    };
  }, []);

  return (
    <div className="hero__frame" aria-hidden="true">
      <svg
        className="frame__svg"
        viewBox="0 0 1440 900"
        preserveAspectRatio={narrow ? 'xMinYMid slice' : 'xMidYMid slice'}
        focusable="false"
      >
        {/* depth 1: the frame line and its corner ticks */}
        <g className="frame__layer" data-depth="1" data-testid="frame-line">
          <rect className="fr-line" x="340" y="120" width="1028" height="700" />
          {/* corner ticks */}
          <path className="fr-tick" d="M322 120H360M340 102V140" />
          <path className="fr-tick" d="M1386 120H1348M1368 102V140" />
          <path className="fr-tick" d="M322 820H360M340 838V800" />
          <path className="fr-tick" d="M1386 820H1348M1368 838V800" />
          {/* edge midpoint ticks */}
          <path className="fr-tick fr-tick--soft" d="M340 470H350M1368 470H1358M884 120V130M884 820V810" />
        </g>

        {/* depth 2.4: nodes + pulse */}
        <g className="frame__layer" data-depth="2.4" data-testid="frame-nodes">
          <rect className="fr-node" x="337.5" y="117.5" width="5" height="5" />
          <rect className="fr-node fr-node--hollow" x="1365.5" y="817.5" width="5" height="5" />
          <circle className="fr-node" cx="340" cy="470" r="2.5" />
          <circle className="fr-pulse" cx="1368" cy="120" r="3" />
        </g>
      </svg>
    </div>
  );
}

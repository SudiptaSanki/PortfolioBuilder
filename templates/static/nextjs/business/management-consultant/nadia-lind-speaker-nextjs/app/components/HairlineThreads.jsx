'use client';

import { useEffect, useState } from 'react';
import { HERO } from '../lib/data';

/**
 * Hairline tracking threads — the delicate gold frame, dotted threads, node dots
 * and tiny coordinate labels lifted from the reference collage aesthetic.
 * Layers carry data-depth so Hero can drift them gently with the pointer.
 */
export default function HairlineThreads() {
  const c = HERO.coords;
  // On tall narrow screens keep the frame's left edge + its labels in view instead of slicing the centre.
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
    <div className="hero__threads" aria-hidden="true">
      <svg
        className="threads__svg"
        viewBox="0 0 1440 900"
        preserveAspectRatio={narrow ? 'xMinYMid slice' : 'xMidYMid slice'}
        focusable="false"
      >
        {/* depth 1: the frame + crop marks */}
        <g className="threads__layer" data-depth="1" data-testid="threads-frame">
          <rect className="th-line" x="352" y="126" width="1008" height="684" />
          {/* corner crop marks */}
          <path className="th-tick" d="M336 126H372M352 110V142" />
          <path className="th-tick" d="M1404 126H1368M1360 110V142" />
          <path className="th-tick" d="M336 810H372M352 794V826" />
          <path className="th-tick" d="M1404 810H1368M1360 794V826" />
          {/* edge registration ticks */}
          <path className="th-tick th-tick--soft" d="M352 468H360M1360 468H1352M880 126V134M880 810V802" />
        </g>

        {/* depth 2.2: dotted threads + crosshair */}
        <g className="threads__layer" data-depth="2.2" data-testid="threads-lines">
          <path className="th-thread" d="M352 300 L764 244" />
          <path className="th-thread" d="M444 810 L684 868" />
          <path className="th-thread" d="M1236 148 L1116 356" />
          <path className="th-cross" d="M948 752H976M962 738V766" />
          <circle className="th-ring" cx="962" cy="752" r="7" />
        </g>

        {/* depth 2.6: node squares + pulse rings */}
        <g className="threads__layer" data-depth="2.6" data-testid="threads-nodes">
          <rect className="th-node" x="349.5" y="297.5" width="5" height="5" />
          <rect className="th-node" x="761.5" y="241.5" width="5" height="5" />
          <rect className="th-node" x="441.5" y="807.5" width="5" height="5" />
          <rect className="th-node" x="681.5" y="865.5" width="5" height="5" />
          <rect className="th-node th-node--hollow" x="1233.5" y="145.5" width="5" height="5" />
          <circle className="th-node" cx="1116" cy="356" r="2.5" />
          <circle className="th-pulse" cx="764" cy="244" r="3" />
          <circle className="th-pulse th-pulse--delay" cx="684" cy="868" r="3" />
        </g>

        {/* depth 3.2: coordinate labels */}
        <g className="threads__layer" data-depth="3.2" data-testid="threads-labels">
          <text className="th-text" x="362" y="292">{c.a}</text>
          <text className="th-text" x="754" y="234" textAnchor="end">{c.b}</text>
          <text className="th-text" x="454" y="830">{c.c}</text>
          <text className="th-text" x="692" y="887">{c.d}</text>
          <text className="th-text" x="1226" y="140" textAnchor="end">{c.e}</text>
        </g>
      </svg>
    </div>
  );
}

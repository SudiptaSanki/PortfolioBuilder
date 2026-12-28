import { useEffect, useRef } from 'react';

const ITEMS = [
  'San Marzano DOP',
  'Fior di Latte',
  'Burrata',
  'Calabrian Nduja',
  'Charred Basil',
  'Black Truffle Honey',
  'Aged Parmigiano',
  '485°C Stone Hearth',
  '72-Hour Dough'
];

// Velocity-skew kinetic ingredient marquee: scroll speed feeds band speed and skew.
export default function Marquee({ reduced }) {
  const trackRef = useRef(null);

  useEffect(() => {
    if (reduced) return undefined;
    const track = trackRef.current;
    if (!track) return undefined;

    let offset = 0;
    let last = performance.now();
    let lastScroll = window.scrollY;
    let scrollVel = 0;
    let raf = 0;

    const onScroll = () => {
      const now = performance.now();
      const dy = window.scrollY - lastScroll;
      lastScroll = window.scrollY;
      const dt = Math.max(8, now - last) / 1000;
      scrollVel += (dy / dt) * 0.055;
      scrollVel = Math.max(-160, Math.min(160, scrollVel));
    };

    const loop = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      scrollVel *= Math.exp(-dt * 3.4);
      const mag = Math.min(1, Math.abs(scrollVel) / 90);
      const speed = 78 + mag * 520;
      offset -= speed * dt;
      const half = track.scrollWidth / 2 || 1;
      if (-offset >= half) offset += half;
      const skew = Math.max(-9, Math.min(9, scrollVel * 0.09));
      track.style.transform = `translate3d(${offset.toFixed(2)}px, 0, 0) skewX(${skew.toFixed(2)}deg)`;
      track.dataset.skew = skew.toFixed(2);
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, [reduced]);

  const row = [...ITEMS, ...ITEMS];

  return (
    <div className={`marquee${reduced ? ' is-static' : ''}`} data-marquee aria-label="What we fire with">
      <div className="marquee-track" ref={trackRef}>
        {row.map((item, i) => (
          <span className="marquee-item" key={`${item}-${i}`} aria-hidden={i >= ITEMS.length ? 'true' : undefined}>
            {item}
            <i className="marquee-star" aria-hidden="true">
              ✦
            </i>
          </span>
        ))}
      </div>
    </div>
  );
}

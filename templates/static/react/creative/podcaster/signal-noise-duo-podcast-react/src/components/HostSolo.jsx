import { useRef } from 'react';
import { HOST_CUTOUT, HOST_H, HOST_W } from '../assets/cutout-data.js';
import SoloWeb from './SoloWeb.jsx';

export default function HostSolo() {
  const stageRef = useRef(null);
  const portraitRef = useRef(null);

  return (
    <section className="solo" id="host" aria-labelledby="host-title">
      <div className="solo__inner shell">
        <div className="solo__stage" ref={stageRef}>
          <figure className="solo__portrait" ref={portraitRef}>
            <img
              src={HOST_CUTOUT}
              width={HOST_W}
              height={HOST_H}
              alt="Theo Marchetti in three-quarter profile, looking to the right, outlined in white."
              decoding="async"
              draggable="false"
            />
          </figure>
          <SoloWeb stageRef={stageRef} portraitRef={portraitRef} />
        </div>

        <div className="solo__note" data-reveal>
          <span className="eyebrow">
            <i>01</i> The host
          </span>
          <h2 className="solo__title" id="host-title">
            He asks the second question.
          </h2>
          <p className="solo__copy">
            Theo Marchetti cut tape at a public radio station for nine years before buying two
            microphones and a room of his own. He edits every episode himself, usually on Sunday
            mornings with the window open. He is a poor guest and a good listener.
          </p>
          <p className="solo__sig">Theo Marchetti</p>
          <span className="solo__meta">Host · Season 4 · Recording since 2024</span>
        </div>

        <span className="solo__stamp" aria-hidden="true">
          Studio B — Quarry Street
        </span>
      </div>
    </section>
  );
}

import Magnetic from './Magnetic.jsx';

export default function ClosingCta({ onReserve }) {
  return (
    <section className="closing" aria-labelledby="closing-title">
      <div className="container closing-inner" data-reveal>
        <h2 id="closing-title" className="closing-title">
          Bring your people. <em>We’ll bring the fire.</em>
        </h2>
        <div className="closing-actions">
          <Magnetic as="button" type="button" className="btn btn-ember btn-lg" data-reserve-open="table" onClick={() => onReserve('table')} strength={0.18}>
            Reserve a table
          </Magnetic>
          <Magnetic as="button" type="button" className="btn btn-ghost btn-lg" data-reserve-open="catering" onClick={() => onReserve('catering')} strength={0.18}>
            Plan a catering event
          </Magnetic>
        </div>
      </div>
    </section>
  );
}

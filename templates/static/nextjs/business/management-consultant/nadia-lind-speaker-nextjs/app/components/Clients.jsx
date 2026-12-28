import { CLIENTS, CLIENTS_CAPTION } from '../lib/data';
import SectionHead from './SectionHead';

export default function Clients() {
  return (
    <section className="section clients-sec" id="clients" data-testid="clients">
      <div className="wrap">
        <SectionHead
          kicker="04 / Selected"
          script="In good company"
          caps="Clients & stages"
          note="Boardrooms, conferences and internal offsites across Europe. Names are set as typographic wordmarks rather than logo files."
        />
        <ul className="clients-grid" data-testid="clients-grid" data-reveal>
          {CLIENTS.map((c) => (
            <li key={c.name} className={`client client--${c.style}`} data-testid="client-tile">
              <span>{c.name}</span>
            </li>
          ))}
        </ul>
        <p className="clients__caption" data-reveal>
          {CLIENTS_CAPTION}
        </p>
      </div>
    </section>
  );
}

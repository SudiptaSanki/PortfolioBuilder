import { PROCESS, ROSTER, CLIENTS } from '../lib/data';

export default function StudioSection() {
  return (
    <section id="studio" className="section studio" aria-labelledby="studio-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="studio-title" className="section-title">
            The studio
          </h2>
          <p className="section-lede">
            Four senior people, one project at a time, working inside your team rather than across a
            conference table from it.
          </p>
        </header>

        <div className="studio-story">
          <p className="story-lead">
            I’m Ada Okonjo, and I started Sable Meridian in 2021 after ten years split between a
            fixed-income trading floor and a payments company that grew from forty people to four
            hundred.
          </p>
          <p>
            The pattern I kept seeing was the same. Designers handed over screens that engineers
            rebuilt from memory, and the careful thinking evaporated in the gap. Regulated products
            make that gap expensive: a payout screen has to be right about money, and a trading
            interface has to stay readable when the market is not calm.
          </p>
          <p>
            So the studio is small on purpose. We take one engagement at a time, keep the people who
            drew the interface on the hook until it ships, and write the code beside the team who
            will keep it. If that sounds like the way you want a project to run, the next step is a
            short note about what you are building.
          </p>
          <p className="story-link-row">
            <a className="text-link" href="#contact">
              Start a conversation
            </a>
          </p>
        </div>

        <div className="process">
          <h3 className="sub-head">How an engagement runs</h3>
          <ol className="process-list">
            {PROCESS.map((item) => (
              <li key={item.title} className="process-step">
                <h4>{item.title}</h4>
                <p>{item.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="studio-lower">
          <div className="roster">
            <h3 className="sub-head">Who you will work with</h3>
            <ul className="roster-list">
              {ROSTER.map((person) => (
                <li key={person.name} className="roster-item">
                  <div className="roster-top">
                    <span className="roster-name">{person.name}</span>
                    <span className="roster-role">{person.role}</span>
                  </div>
                  <p className="roster-bio">{person.bio}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="clients">
            <h3 className="sub-head">Selected clients</h3>
            <p className="clients-note">
              A few of the teams we have worked with since 2021. Names and engagements on this page
              are invented for the template.
            </p>
            <ul className="client-list">
              {CLIENTS.map((client) => (
                <li key={client}>{client}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

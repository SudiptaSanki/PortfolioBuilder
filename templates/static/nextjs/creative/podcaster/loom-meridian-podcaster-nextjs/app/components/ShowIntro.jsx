import { SHOW } from '../lib/data';

export default function ShowIntro() {
  return (
    <section className="section show-sec" id="show" data-testid="show">
      <div className="wrap show-grid">
        <div className="show-lead-col">
          <p className="kicker">The show</p>
          <p className="show-lead" data-reveal data-testid="show-lead">
            A fortnightly conversation with people who make things <em>slowly</em>.
          </p>
        </div>
        <div className="show-body-col">
          <p className="show-body" data-reveal>
            Loom &amp; Meridian is recorded in one sitting in a small room in Glasgow. One guest, one long conversation,
            and the closing question we ask everyone: what have you kept?
          </p>
          <p className="show-body" data-reveal>
            The guests are weavers, piano tuners, book conservators, radio essayists and other people whose work takes
            the time it takes. Nothing is scripted and nothing is re-recorded.
          </p>
          <dl className="show-facts" data-reveal>
            <div>
              <dt>Host</dt>
              <dd>{SHOW.host}, writer and former radio producer</dd>
            </div>
            <div>
              <dt>Recorded</dt>
              <dd>Studio B, Garnethill, Glasgow</dd>
            </div>
            <div>
              <dt>New episodes</dt>
              <dd>Every other Thursday</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

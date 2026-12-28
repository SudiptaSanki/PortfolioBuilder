import TokenLatencySwitch from './TokenLatencySwitch';
import FocusRingStepper from './FocusRingStepper';
import CommandBarPalette from './CommandBarPalette';

export default function SystemsSection() {
  return (
    <section id="systems" className="section systems" aria-labelledby="systems-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="systems-title" className="section-title">
            Architecture and motion lab
          </h2>
          <p className="section-lede">
            Three small components from client work, running live on this page. Click, type and tab
            through them; each one is plain React and CSS with no animation library.
          </p>
        </header>

        <div className="lab-strip">
          <article className="lab-plate" aria-labelledby="lab-tokens-title">
            <header className="lab-head">
              <h3 id="lab-tokens-title" className="lab-title">
                Token latency switch
              </h3>
              <p className="lab-desc">
                Change a token pack, then flip batching on to watch the same update wait for the next
                flush. The readout shows how long the pipeline held it.
              </p>
            </header>
            <div className="lab-stage">
              <TokenLatencySwitch />
            </div>
          </article>

          <article className="lab-plate" aria-labelledby="lab-stepper-title">
            <header className="lab-head">
              <h3 id="lab-stepper-title" className="lab-title">
                Accessible focus ring stepper
              </h3>
              <p className="lab-desc">
                A three-step card setup where focus follows you. Advance with the button, the arrow
                keys, or Tab, and the ring always lands somewhere useful.
              </p>
            </header>
            <div className="lab-stage">
              <FocusRingStepper />
            </div>
          </article>

          <article className="lab-plate" aria-labelledby="lab-palette-title">
            <header className="lab-head">
              <h3 id="lab-palette-title" className="lab-title">
                Command bar palette preview
              </h3>
              <p className="lab-desc">
                Open the bar and type. Rows filter as you go, the arrow keys move the selection, Enter
                runs the command and Escape closes it again.
              </p>
            </header>
            <div className="lab-stage">
              <CommandBarPalette />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

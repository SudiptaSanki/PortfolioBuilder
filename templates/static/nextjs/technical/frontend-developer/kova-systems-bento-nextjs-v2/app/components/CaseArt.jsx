// Small decorative illustrations for the case-study cards. Pure CSS/DOM, aria-hidden,
// fixed aspect ratio so the card never shifts while fonts settle.
export default function CaseArt({ kind }) {
  if (kind === 'receipt') {
    return (
      <span className="art art--receipt">
        <span className="art-mini-pay">
          <span className="art-mini-pay__check" />
          <span className="art-mini-pay__amount">$240.00</span>
          <span className="art-mini-pay__to">Paid to Anya Sokolova</span>
        </span>
        <span className="art-mini-card">
          <span className="art-mini-card__brand">Settle</span>
          <span className="art-mini-card__num">•••• 4912</span>
        </span>
      </span>
    );
  }
  if (kind === 'tokens') {
    return (
      <span className="art art--tokens">
        <span className="art-swatches">
          <i className="art-swatch is-porcelain" />
          <i className="art-swatch is-slate" />
          <i className="art-swatch is-rim" />
          <i className="art-swatch is-citron" />
          <i className="art-swatch is-ink" />
          <i className="art-swatch is-graphite" />
        </span>
        <span className="art-radii" aria-hidden="true">
          <i className="art-radius">
            <i />
          </i>
          <i className="art-radius art-radius--b">
            <i />
          </i>
          <i className="art-radius art-radius--c">
            <i />
          </i>
        </span>
      </span>
    );
  }
  return (
    <span className="art art--checks">
      <span className="art-pr-row">
        <span className="art-pr-num">#412</span>
        <span className="art-pr-line" />
        <span className="art-pr-pills">
          <i />
          <i />
          <i />
        </span>
      </span>
      <span className="art-pr-row art-pr-row--b">
        <span className="art-pr-num">#418</span>
        <span className="art-pr-line art-pr-line--short" />
        <span className="art-pr-pills">
          <i />
          <i />
          <i />
        </span>
      </span>
      <span className="art-pr-flag">Merged</span>
    </span>
  );
}

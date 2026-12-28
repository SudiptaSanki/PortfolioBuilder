import CoverCanvas from './CoverCanvas.jsx';

// Interactive CSS 3D jewel-case preview for the liner sheet.
// The lid is hinged on the left; pressing the case (or the button below it)
// swings the clear lid open and the rainbow disc slides out and spins.
export default function CasePreview({ album, open, onToggle }) {
  return (
    <div className={`case-preview${open ? ' is-open' : ''}`} data-open={open ? '1' : '0'} data-case-preview>
      <button
        type="button"
        className="case-3d"
        onClick={onToggle}
        aria-pressed={open}
        aria-label={open ? `Close the lid of ${album.title}` : `Open the lid of ${album.title}`}
        data-case-toggle
      >
        <span className="case-3d__tray" aria-hidden="true">
          <span className="case-3d__tray-lip" />
          <span className="case-3d__hub" />
          <span className="case-3d__disc">
            <span className="case-3d__disc-hole" />
            <span className="case-3d__disc-sheen" />
          </span>
        </span>
        <span className="case-3d__lid" data-lid>
          <span className="case-3d__front">
            <CoverCanvas album={album} px={520} className="case-3d__cover" label={`${album.title} cover art`} />
            <span className="case-3d__gloss" aria-hidden="true" />
          </span>
          <span className="case-3d__inside" aria-hidden="true">
            <span className="case-3d__inside-card">
              <span className="case-3d__inside-cat">{album.catalog}</span>
              <span className="case-3d__inside-title">{album.title}</span>
              <span className="case-3d__inside-meta">{album.artist}, {album.year}</span>
            </span>
          </span>
        </span>
      </button>
      <p className="case-preview__hint" aria-hidden="true">{open ? 'Lid open. Press the case to close it.' : 'Press the case to open its lid.'}</p>
    </div>
  );
}

export default function Footer({ onBid }) {
  return (
    <footer className="site-footer" id="footer">
      <div className="wrap footer-top">
        <div className="footer-brand">
          <p className="footer-kicker mono">KESTREL STRUCTURAL · KESTREL · 72</p>
          <p className="footer-mark" aria-hidden="true">
            KESTREL <span>·</span> 72
          </p>
          <p className="footer-line">
            Steel, concrete and civil engineering for dense city sites. We engineer, lift and frame
            the structures that hold cities up.
          </p>
          <button type="button" className="btn btn-amber" onClick={onBid} data-open-bid>
            Request a structural bid
          </button>
        </div>
        <div className="footer-col">
          <p className="footer-col-title mono">STUDIO</p>
          <ul>
            <li>Meridian Wharf Yard</li>
            <li>London E14 · United Kingdom</li>
            <li>Rotterdam · Singapore</li>
            <li>bids@kestrelstructural.co.uk</li>
          </ul>
        </div>
        <div className="footer-col">
          <p className="footer-col-title mono">SECTIONS</p>
          <ul>
            <li>
              <a href="#timeline">01 · Timeline</a>
            </li>
            <li>
              <a href="#compare">02 · Structural compare</a>
            </li>
            <li>
              <a href="#systems">03 · Systems ledger</a>
            </li>
            <li>
              <a href="#projects">04 · Project index</a>
            </li>
            <li>
              <a href="#lab">05 · Beam &amp; crane load lab</a>
            </li>
          </ul>
        </div>
        <div className="footer-col">
          <p className="footer-col-title mono">COLOPHON</p>
          <ul>
            <li>8 s timelapse → 72 WebP frames</li>
            <li>Scroll-scrubbed &lt;canvas&gt; stage</li>
            <li>React 18 + Vite · self-hosted WOFF2</li>
            <li>Photography: Pexels (licence-free)</li>
            <li>Hook cutout: rembg isnet-general-use</li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-bottom mono">
        <span>© 2026 KESTREL STRUCTURAL — DEMO TEMPLATE</span>
        <span>STEEL STRUCTURES · CONCRETE · CIVIL</span>
        <span>72 / 72 FRAMES</span>
      </div>
    </footer>
  );
}

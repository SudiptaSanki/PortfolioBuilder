import { PROFILE } from '../lib/data';

export default function Footer() {
  return (
    <footer className="site-foot" data-testid="site-foot">
      <div className="site-foot__line">
        <span>
          © 2026 <strong>{PROFILE.name}</strong> · {PROFILE.role}
        </span>
        <span>Fictional reference portfolio · Job / CV edition · Next.js 15 static export</span>
      </div>
      <div className="site-foot__line">
        <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
        <span className="site-foot__mid">Open to Staff / Principal Systems Roles · Remote or London</span>
        <a className="site-foot__top" href="#top">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}

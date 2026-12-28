// Email link wrapped in Cloudflare's <!--email_off--> ... <!--email_on--> guard comments.
// The csb.app host runs Cloudflare Email Address Obfuscation, which rewrites mailto: anchors
// in the served HTML and would otherwise break React hydration on the live preview.
// The comments are inert on every other host: the browser simply sees the anchor.
// `html` lets a caller pass trusted inline markup (for example a Lucide icon) inside the anchor.

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export default function MailLink({ className = '', testid, email, children, html }) {
  const cls = className ? ` class="${esc(className)}"` : '';
  const tid = testid ? ` data-testid="${esc(testid)}"` : '';
  const inner = html != null ? html : esc(children ?? email);
  const markup = `<!--email_off--><a${cls}${tid} href="mailto:${esc(email)}">${inner}</a><!--email_on-->`;
  return <span className="mail-wrap" dangerouslySetInnerHTML={{ __html: markup }} />;
}

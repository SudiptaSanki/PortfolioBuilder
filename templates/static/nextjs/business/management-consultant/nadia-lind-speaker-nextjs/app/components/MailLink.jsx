// Email link wrapped in Cloudflare's <!--email_off--> ... <!--email_on--> guard comments.
// The csb.app host runs Cloudflare Email Address Obfuscation, which rewrites mailto: anchors
// in the served HTML and would therefore break React hydration on the live preview.
// The comments are inert in every other host: the browser simply sees the anchor.

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export default function MailLink({ className = '', testid, email, children }) {
  const cls = className ? ` class="${esc(className)}"` : '';
  const tid = testid ? ` data-testid="${esc(testid)}"` : '';
  const html = `<!--email_off--><a${cls}${tid} href="mailto:${esc(email)}">${esc(children ?? email)}</a><!--email_on-->`;
  return <span className="mail-wrap" dangerouslySetInnerHTML={{ __html: html }} />;
}

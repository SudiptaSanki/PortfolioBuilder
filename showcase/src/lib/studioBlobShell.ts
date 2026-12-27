/**
 * showcase/src/lib/studioBlobShell.ts
 * Two-layer trusted blob: new-tab wrapper shell.
 *
 * Opening untrusted user HTML/CSS/JS directly as a top-level blob: URL gives it
 * the creator origin's localStorage, IndexedDB (Firebase Auth), and BroadcastChannel.
 * This shell keeps the top-level blob: tab free of user DOM/scripts and mounts all
 * user markup inside a full-viewport <iframe sandbox="allow-scripts"> (opaque null origin).
 */

import { escapeHtml, escapeRawtextClose, generateSessionToken } from './studioSanitize';

export interface BlobShellSession {
  sessionId: string;
  token: string;
  shellUrl: string;
  channel: BroadcastChannel | null;
  pushHtml: (html: string) => void;
  close: () => void;
}

function buildTrustedShellHtml(
  sessionId: string,
  token: string,
  title: string,
  initialHtml: string
): string {
  const safeInitialJson = escapeRawtextClose(JSON.stringify(initialHtml));
  const safeSessionJson = escapeRawtextClose(JSON.stringify(sessionId));
  const safeTokenJson = escapeRawtextClose(JSON.stringify(token));
  const safeTitle = escapeHtml(title || 'Live Preview');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; frame-src 'self' blob: data: about:; child-src 'self' blob: data: about:;">
<title>${safeTitle} | Portfolio Builder Sandbox</title>
<style>
  html, body { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; background: #09090b; }
  iframe { display: block; width: 100vw; height: 100vh; border: 0; background: #09090b; }
</style>
</head>
<body>
<iframe id="pb-sandbox-frame" title="${safeTitle}" sandbox="allow-scripts allow-forms allow-popups" referrerpolicy="no-referrer"></iframe>
<script>
(function () {
  var sessionId = ${safeSessionJson};
  var token = ${safeTokenJson};
  var frame = document.getElementById('pb-sandbox-frame');
  if (!frame) return;
  frame.srcdoc = ${safeInitialJson};

  if (typeof BroadcastChannel === 'function') {
    var ch = new BroadcastChannel('pb-blob-' + sessionId);
    ch.addEventListener('message', function (ev) {
      var d = ev && ev.data;
      if (!d || d.sessionId !== sessionId || d.token !== token) return;
      if (d.type === 'pb-blob-update' && typeof d.html === 'string') {
        frame.srcdoc = d.html;
      }
    });
    try {
      ch.postMessage({ type: 'pb-blob-ready', sessionId: sessionId, token: token });
    } catch (e) {}
  }
})();
</script>
</body>
</html>`;
}

export function openSandboxedBlobTab(title: string, initialHtml: string): BlobShellSession {
  const sessionId = generateSessionToken();
  const token = generateSessionToken();
  const shellHtml = buildTrustedShellHtml(sessionId, token, title, initialHtml);
  const blob = new Blob([shellHtml], { type: 'text/html;charset=utf-8' });
  const shellUrl = URL.createObjectURL(blob);

  let latestHtml = initialHtml;
  let channel: BroadcastChannel | null = null;
  if (typeof BroadcastChannel !== 'undefined') {
    channel = new BroadcastChannel(`pb-blob-${sessionId}`);
    channel.addEventListener('message', (ev) => {
      const d = ev?.data;
      if (d && d.type === 'pb-blob-ready' && d.sessionId === sessionId && d.token === token) {
        try {
          channel?.postMessage({
            type: 'pb-blob-update',
            sessionId,
            token,
            html: latestHtml,
          });
        } catch {
          // Ignore closed channel
        }
      }
    });
  }

  // Always open with noopener,noreferrer so the new tab has zero access to window.opener
  window.open(shellUrl, '_blank', 'noopener,noreferrer');

  // Keep blob URL alive long enough for the new tab to load, then revoke safely
  const revokeTimer = setTimeout(() => {
    URL.revokeObjectURL(shellUrl);
  }, 60000);

  return {
    sessionId,
    token,
    shellUrl,
    channel,
    pushHtml: (html: string) => {
      latestHtml = html;
      if (!channel) return;
      try {
        channel.postMessage({ type: 'pb-blob-update', sessionId, token, html });
      } catch {
        // Ignore closed channel
      }
    },
    close: () => {
      clearTimeout(revokeTimer);
      URL.revokeObjectURL(shellUrl);
      if (channel) {
        channel.close();
        channel = null;
      }
    },
  };
}

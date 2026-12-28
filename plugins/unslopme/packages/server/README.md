# @unslopme/server

Zero-dependency HTTP and webhook API for **UnslopMe**. Same engine as the MCP
server, shaped for Discord, Slack and Telegram bots, browser apps, and CI jobs,
including the 10-point security and privacy audit, the curated non-slop stack and
the three 1.4.0 runtime gates. Node 18+, MIT.

```bash
npx -y @unslopme/server --port 8787
# unslopme-server 1.4.0 listening on http://127.0.0.1:8787
```

CORS is open by default so a web app or a bot platform can call it directly. Every
JSON response has the shape:

```json
{ "ok": true, "tool": "audit_unslop", "text": "human-readable report", "data": { } }
```

Errors answer `{ "ok": false, "error": "..." }` with a 4xx status.

## Endpoints

| Method | Path | Body / query | Purpose |
| --- | --- | --- | --- |
| GET | `/health` | — | Liveness, version, rule counts, uptime |
| GET | `/api` | — | Route index |
| GET | `/api/tools` | — | MCP tool descriptors |
| POST | `/api/audit` | `{ code }` or `{ path }` or a raw HTML/CSS body | Audit for AI design slop |
| GET | `/api/audit` | `?code=` `?path=` | Same, for bots that only do GET |
| POST | `/audit/security` | `{ code }` or `{ path }` or a raw HTML/CSS body | 10-point security and privacy audit |
| POST | `/api/audit/security` | same | Same route, namespaced form |
| GET | `/audit/security` | `?code=` `?path=` | Same, for bots that only do GET |
| POST | `/api/humanize` | `{ text }` or a raw text body | Copy check with rewrites |
| GET | `/api/humanize` | `?text=` | Same |
| GET | `/api/palette` | `?mood=&harmony=&seed=&mode=&hue=&contrast=` | 60-30-10 palette |
| GET | `/api/hero` | `?id=&index=&seed=&includeCode=` | Non-split hero architecture |
| GET | `/api/checklist` | `?area=&format=` | Craft checklist |
| GET | `/gates` | `?id=&format=` | The hover-delta and zero-CLS gates (also `/api/gates`) |
| POST | `/api/verify-config` | `{ url, dir, outDir, ci }` | Verification config + runner |
| GET | `/stack` | `?category=&need=&framework=&limit=&format=` | Curated non-slop stack, ranked against a brief |
| GET | `/api/stack` | same | Same route, namespaced form |
| POST | `/api/stack` | `{ category, need, framework, limit, format }` | Same, with a JSON body |

## The security audit

```bash
curl -s http://127.0.0.1:8787/audit/security \
  -H 'content-type: application/json' \
  -d '{"code":"<form><input type=\"tel\" name=\"phone\"></form>"}'
```

`data.points` carries all ten checks with `status` (`fail`, `pass` or `n/a`),
`evidence`, `exposure` and `fix`; `data.summary.failedIds` is the short list a
bot should post. `text` is the same report as Markdown.

## Examples

```bash
curl http://127.0.0.1:8787/health

curl -X POST http://127.0.0.1:8787/api/audit \
  -H 'content-type: application/json' \
  -d '{"code":"<section class=\"hero\"><h1>Design that matters.</h1><img src=\"a.png\"></section>"}'

curl -X POST http://127.0.0.1:8787/api/audit \
  -H 'content-type: text/html' \
  --data-binary @dist/index.html

curl -X POST http://127.0.0.1:8787/api/humanize \
  -H 'content-type: text/plain' \
  --data-binary "In today's fast-paced world, we elevate teams seamlessly."

curl 'http://127.0.0.1:8787/api/palette?mood=midnight-cobalt&harmony=triadic'
curl 'http://127.0.0.1:8787/api/hero?seed=studio&includeCode=false'
curl 'http://127.0.0.1:8787/api/checklist?area=3d&format=markdown'
```

## Bots

### Discord slash command

Discord needs an interaction response within three seconds. Audit a short snippet
inline; for a large file, defer and follow up.

```js
// POST /interactions (Ed25519 verification omitted for brevity)
export default async function handler(req, res) {
  const { data } = req.body;
  if (data.name === 'unslop') {
    const code = data.options?.find((o) => o.name === 'code')?.value ?? '';
    const response = await fetch(`${process.env.UNSLOPME_URL}/api/audit`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ code, filename: 'discord.html' })
    });
    const { ok, data: report, error } = await response.json();
    const content = ok
      ? `**${report.score}/100** (${report.grade}) — ${report.findings.length} findings\n` +
        report.findings.slice(0, 5).map((f) => `• [${f.severity}] ${f.title}`).join('\n')
      : `Audit failed: ${error}`;
    return res.json({ type: 4, data: { content } });
  }
  res.status(404).end();
}
```

### Slack slash command

```js
export default async function handler(req, res) {
  const text = req.body.text || '';
  const response = await fetch(`${process.env.UNSLOPME_URL}/api/audit`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ code: text })
  });
  const { ok, data: report } = await response.json();
  res.json({
    response_type: 'in_channel',
    text: ok
      ? `${report.score}/100 (${report.grade}). Worst: ${report.findings[0]?.title ?? 'nothing'}`
      : 'Audit failed.'
  });
}
```

### Telegram webhook

```js
const message = update.message?.text ?? '';
const response = await fetch(`${API_URL}/api/humanize`, {
  method: 'POST',
  headers: { 'content-type': 'text/plain' },
  body: message
});
const { data } = await response.json();
await sendMessage(chatId, data.score >= 85 ? 'Reads like a person.' : `Tells: ${data.findings.map((f) => f.title).join('; ')}`);
```

## Configuration

| Flag | Env | Default | Purpose |
| --- | --- | --- | --- |
| `--port` | `PORT` | `8787` | Listen port (`0` picks a free one) |
| `--host` | `HOST` | `127.0.0.1` | Use `0.0.0.0` in a container |
| `--cors` | `UNSLOPME_CORS_ORIGIN` | `*` | Restrict to one origin |
| `--max-body` | `UNSLOPME_MAX_BODY` | `2097152` | Request body cap in bytes (413 above it) |
| `--quiet` | — | off | No startup banner |

## Deploy

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
ENV HOST=0.0.0.0 PORT=8787
EXPOSE 8787
CMD ["node", "bin/unslopme-server.js"]
```

Health check: `GET /health` returns `200` with `{ "ok": true }`.

Keep it on loopback (`127.0.0.1`) for local and CI use: `POST /api/audit` with a
`path` reads files on the host, so expose that parameter only to trusted callers
or put the server behind your own auth. Browser-safe routes (`/api/palette`,
`/api/hero`, `/api/checklist`, `text`-body `/api/humanize`) need no filesystem
access and can be exposed with `--cors <origin>`.

## Programmatic use

```js
import { createUnslopServer, startServer } from '@unslopme/server';

const running = await startServer({ port: 0, host: '127.0.0.1' });
console.log(running.url);        // http://127.0.0.1:53421
await running.close();
```

`createUnslopServer({ corsOrigin, maxBodyBytes })` returns an `http.Server` you
can mount in a test or embed in an existing process.

## Development

```bash
node --test test/          # 22 tests: routes, CORS, body formats, error paths
```

The routes call the same tool handlers as the MCP server
(`../mcp/src/tools.js`), so the two surfaces cannot drift apart.

## Licence

MIT.

#!/usr/bin/env python3
"""Deploy a self-contained Clone X-Ray viewer.html to CodeSandbox as a static sandbox.

The Define API is text-only, and viewer.html already embeds every screenshot as a data: URI,
so the whole report ships as a single index.html + sandbox.config.json (static template).

Usage:
    python3 tools/clone-xray/deploy_viewer.py tools/clone-xray/demo-kurokawa/viewer.html \
        [--out tools/clone-xray/demo-kurokawa/deploy.json]
"""
import json
import pathlib
import sys
import time
import urllib.request


def main():
    args = sys.argv[1:]
    if not args or '--confirm-public-upload' not in args:
        raise SystemExit(
            __doc__
            + '\nSafety guard: pass --confirm-public-upload to explicitly confirm uploading viewer.html to the public CodeSandbox Define API.'
        )
    positional = [a for a in args if not a.startswith('--')]
    if not positional:
        raise SystemExit(__doc__)
    src = pathlib.Path(positional[0]).resolve()
    out = src.parent / 'deploy.json'
    if '--out' in args:
        out = pathlib.Path(args[args.index('--out') + 1]).resolve()
    html = src.read_text(encoding='utf-8')
    if '\x00' in html:
        raise SystemExit('viewer.html contains null bytes — not deployable through the Define API')
    files = {
        'index.html': {'content': html},
        'sandbox.config.json': {'content': json.dumps({'template': 'static'}, separators=(',', ':'))},
    }
    body = json.dumps({'files': files}).encode('utf-8')
    print(f'{src.name}: {len(html):,} chars → POST {len(body):,} bytes to CodeSandbox Define API')
    req = urllib.request.Request(
        'https://codesandbox.io/api/v1/sandboxes/define?json=1',
        data=body,
        headers={'Content-Type': 'application/json', 'Accept': 'application/json'},
    )
    last = None
    for attempt in range(1, 4):
        try:
            with urllib.request.urlopen(req, timeout=300) as resp:
                payload = json.loads(resp.read().decode('utf-8'))
            sid = payload.get('sandbox_id')
            if not sid:
                raise RuntimeError(f'no sandbox_id in response: {payload}')
            result = {
                'sandbox_id': sid,
                'live': f'https://{sid}.csb.app/',
                'editor': f'https://codesandbox.io/s/{sid}',
                'source': src.name,
                'bytes': len(body),
                'files': len(files),
                'deployedAt': time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime()),
            }
            out.write_text(json.dumps(result, indent=2))
            print(json.dumps(result, indent=2))
            return
        except Exception as e:  # noqa: BLE001
            last = e
            print(f'attempt {attempt} failed: {e}')
            time.sleep(3 * attempt)
    raise SystemExit(f'deploy failed: {last}')


if __name__ == '__main__':
    main()

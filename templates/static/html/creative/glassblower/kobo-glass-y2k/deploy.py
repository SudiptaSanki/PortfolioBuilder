#!/usr/bin/env python3
"""Deploy templates/kobo-glass-y2k to CodeSandbox (static).

fonts.css and cutouts.css carry every woff2 and webp as data URIs, so the Define
API only ever receives text. Writes the sandbox id to .cache/csb-kobo-glass.json.
"""
import json
import pathlib
import sys
import urllib.request

ROOT = pathlib.Path('/workspace/templates/kobo-glass-y2k')
OUT = pathlib.Path('/workspace/.cache/csb-kobo-glass.json')

SKIP_SUFFIX = ('.woff2', '.png', '.jpg', '.webp', '.zip', '.py', '.md')
SKIP_DIRS = ('verify/', 'node_modules/', '.git/')


def main() -> int:
    files = {}
    for path in sorted(ROOT.rglob('*')):
        if not path.is_file():
            continue
        rel = path.relative_to(ROOT).as_posix()
        if rel.startswith(SKIP_DIRS):
            continue
        if rel.endswith(SKIP_SUFFIX):
            continue
        files[rel] = {'content': path.read_text(encoding='utf-8')}

    payload = json.dumps({'files': files}).encode('utf-8')
    print('files:', len(files), 'payload: %.2f MB' % (len(payload) / 1048576))
    req = urllib.request.Request(
        'https://codesandbox.io/api/v1/sandboxes/define?json=1',
        data=payload,
        headers={'Content-Type': 'application/json', 'Accept': 'application/json'},
        method='POST',
    )
    with urllib.request.urlopen(req, timeout=240) as response:
        body = json.loads(response.read().decode('utf-8'))
    sandbox_id = body.get('sandbox_id')
    if not sandbox_id:
        print('unexpected response:', body)
        return 1
    url = 'https://%s.csb.app/' % sandbox_id
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps({
        'id': sandbox_id,
        'live': url,
        'editor': 'https://codesandbox.io/s/%s' % sandbox_id,
        'files': sorted(files),
        'at': '2026-12-18T00:00:00Z',
    }, indent=1))
    print('sandbox:', sandbox_id)
    print('url:', url)
    print('editor: https://codesandbox.io/s/%s' % sandbox_id)
    return 0


if __name__ == '__main__':
    sys.exit(main())

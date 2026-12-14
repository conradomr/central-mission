#!/usr/bin/env python3
from pathlib import Path
import hashlib
import sys
import zipfile

ROOT = Path(__file__).resolve().parent.parent
FILES = [
    'manifest.json',
    'plugin.js',
    'index.html',
    'icon.svg',
    'LICENSE',
    'ICONS-LICENSE',
    'i18n/en.json',
    'i18n/pt-br.json',
]

out = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else ROOT.parent / 'central-mission.zip'
out.parent.mkdir(parents=True, exist_ok=True)

with zipfile.ZipFile(out, 'w', compression=zipfile.ZIP_DEFLATED) as archive:
    for name in FILES:
        archive.write(ROOT / name, arcname=name)

digest = hashlib.sha256(out.read_bytes()).hexdigest()
print(f'wrote {out}')
print(f'sha256 {digest}')

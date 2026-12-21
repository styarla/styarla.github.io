"""Refresh local CSS and JavaScript URLs in the static HTML before publishing."""
import hashlib
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ASSET = re.compile(r'(?P<attr>href|src)="(?P<path>css/[\w.-]+\.css|js/[\w.-]+\.js)(?:\?v=[\w.-]+)?"')


def versioned_url(match):
    path = match["path"]
    version = hashlib.sha256((ROOT / path).read_bytes()).hexdigest()[:12]
    return f'{match["attr"]}="{path}?v={version}"'


if __name__ == "__main__":
    for page in sorted(ROOT.glob("*.html")):
        html = page.read_text(encoding="utf-8")
        updated = ASSET.sub(versioned_url, html)
        if updated != html:
            page.write_text(updated, encoding="utf-8")
            print(page.name)

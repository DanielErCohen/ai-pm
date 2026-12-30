#!/usr/bin/env python3
"""Writes the content security policy and referrer policy into every page.

GitHub Pages cannot send these as headers, so each page carries them as meta tags.
Inline scripts are allowed by their SHA-256, so run this again after any change to a
page's inline script (the demo pages). Run from the repository root:

    python3 tools/csp.py          # write
    python3 tools/csp.py --check  # exit 1 if a page is missing or out of date
"""
import base64
import hashlib
import pathlib
import re
import sys

SITE = pathlib.Path(__file__).resolve().parent.parent
COUNTER = "https://danielercohen.goatcounter.com"
SCRIPT = re.compile(r"<script(?P<attrs>[^>]*)>(?P<body>.*?)</script>", re.S)
OLD = re.compile(r'<meta http-equiv="Content-Security-Policy"[^>]*/>\n?<meta name="referrer"[^>]*/>\n?')
CHARSET = re.compile(r'<meta charset="utf-8"\s*/?>\n?', re.I)


def policy(html):
    hashes = []
    for m in SCRIPT.finditer(html):
        if "src=" in m["attrs"] or "application/" in m["attrs"]:
            continue
        digest = base64.b64encode(hashlib.sha256(m["body"].encode()).digest()).decode()
        hashes.append(f" 'sha256-{digest}'")
    return "; ".join([
        "default-src 'self'",
        "script-src 'self'" + "".join(hashes),
        "style-src 'self' 'unsafe-inline'",  # pages colour sections with style attributes
        f"img-src 'self' data: {COUNTER}",
        f"connect-src 'self' {COUNTER}",
        "object-src 'none'",
        "base-uri 'none'",
        "form-action 'none'",
    ])


def apply(html):
    html = OLD.sub("", html)
    tags = (f'<meta http-equiv="Content-Security-Policy" content="{policy(html)}"/>\n'
            '<meta name="referrer" content="strict-origin-when-cross-origin"/>\n')
    m = CHARSET.search(html)
    if not m:
        raise ValueError("no <meta charset>")
    head = m[0] if m[0].endswith("\n") else m[0] + "\n"
    return html[:m.start()] + head + tags + html[m.end():]


def main():
    check = "--check" in sys.argv[1:]
    stale = 0
    pages = sorted(p for p in SITE.rglob("*.html") if "tools" not in p.relative_to(SITE).parts)
    for page in pages:
        old = page.read_text(encoding="utf-8")
        try:
            new = apply(old)
        except ValueError as e:
            sys.exit(f"csp: {page.relative_to(SITE)}: {e}")
        if apply(new) != new:
            sys.exit(f"csp: {page.relative_to(SITE)}: the result is not stable")
        if new != old:
            stale += 1
            if check:
                print(f"csp: out of date: {page.relative_to(SITE)}")
            else:
                page.write_text(new, encoding="utf-8")
    print(f"csp: {len(pages)} pages, {stale} {'out of date' if check else 'written'}")
    return 1 if check and stale else 0


if __name__ == "__main__":
    sys.exit(main())

#!/usr/bin/env python3
"""Internal link checker for the static site: files, #anchors, aria id references, CSS url(), duplicate ids.

An aria reference to an id that the page's own inline scripts write as id="<name>" counts as satisfied, because
the script creates that element when a panel opens (the Work task board demo does this for drTitle).

Two more checks run on the content pages (every page outside a *-demo folder): the header, footer and SVG symbol sprite are
identical once relative path prefixes and aria-current are normalised, and the tool count word on the toolkit index and the
home page ("twelve tools") matches the number of tool cards on the toolkit index.

Usage: python3 linkcheck.py [site-folder]
The site folder defaults to the folder above this script. Exit code 0 means clean, 1 means a finding.
"""
import os, re, sys
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote

SITE = os.path.realpath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
BASE = 'https://danielercohen.github.io/ai-pm/'
SKIP = ('http:', 'https:', 'mailto:', 'tel:', 'data:', 'javascript:', '//')


class P(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids = []
        self.refs = []      # (kind, value)
        self.idrefs = []    # (attr, id)
        self.script = ''    # text of the inline scripts
        self._in_script = False

    def handle_endtag(self, tag):
        if tag == 'script':
            self._in_script = False

    def handle_data(self, data):
        if self._in_script:
            self.script += data

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'script':
            self._in_script = True
        if 'id' in a:
            self.ids.append(a['id'])
        if tag == 'a' and a.get('name'):
            self.ids.append(a['name'])
        for k in ('href', 'src'):
            # a same-page link with data-view is a view switch the page's own script handles
            if k == 'href' and 'data-view' in a and (a[k] or '').startswith('#'):
                continue
            if k in a and a[k] is not None:
                self.refs.append((f'{tag}[{k}]', a[k]))
        for k in ('aria-controls', 'aria-labelledby', 'aria-describedby'):
            if k in a and a[k]:
                for i in a[k].split():
                    self.idrefs.append((k, i))


def pages():
    out = []
    for root, dirs, files in os.walk(SITE):
        dirs[:] = [d for d in dirs if d not in ('.git', 'node_modules')]
        for f in files:
            if f.endswith('.html'):
                out.append(os.path.join(root, f))
    return sorted(out)


def norm_block(html, pattern, prefix):
    """The first block matching pattern, with the page's path prefix and aria-current taken out."""
    m = re.search(pattern, html, re.S)
    if not m:
        return None
    b = re.sub(r' aria-current="[^"]*"', '', m.group(0))
    b = re.sub(r'((?:href|src)=")https://danielercohen\.github\.io/ai-pm/', r'\1', b)  # the 404 page uses full addresses
    if prefix:
        b = re.sub(r'((?:href|src)=")' + re.escape(prefix), r'\1', b)
    return re.sub(r'\s+', ' ', b)


SHARED = {
    'header': r'<header class="site".*?</header>',
    'footer': r'<footer class="site.*?</footer>',
    'symbol sprite': r'<svg aria-hidden="true" focusable="false" height="0".*?</defs></svg>',
}
NUMBERS = {w: i for i, w in enumerate('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split())}


def shared_blocks_check(content):
    """Return findings: (page, block) for each page whose shared block differs from the first page's, or is missing."""
    bad, ref = [], {}
    for p in content:
        rel = os.path.relpath(p, SITE)
        prefix = '../' * rel.count(os.sep)
        html = open(p, encoding='utf-8').read()
        for name, pat in SHARED.items():
            b = norm_block(html, pat, prefix)
            if b is None:
                bad.append((rel, name + ' missing'))
            elif name not in ref:
                ref[name] = (rel, b)
            elif b != ref[name][1]:
                bad.append((rel, name + ' differs from ' + ref[name][0]))
    return bad


def tool_count_check():
    """Return findings for the count word ("twelve tools") against the tool cards on the toolkit index."""
    bad = []
    idx = open(os.path.join(SITE, 'toolkit', 'index.html'), encoding='utf-8').read()
    cards = len(re.findall(r'<article class="tile\b', idx))
    for rel in ('toolkit/index.html', 'index.html'):
        html = open(os.path.join(SITE, rel), encoding='utf-8').read()
        body = re.sub(r'(?s)<(script|style|head)\b.*?</\1>', '', html)
        text = re.sub(r'<[^>]+>', ' ', body)
        words = re.findall(r'\b(' + '|'.join(NUMBERS) + r') tools\b', text, re.I)
        if not words:
            bad.append((rel, 'no tool count word found'))
        for w in words:
            if NUMBERS[w.lower()] != cards:
                bad.append((rel, f'says "{w} tools", the toolkit index has {cards} cards'))
    if cards == 0:
        bad.append(('toolkit/index.html', 'no tool cards found'))
    return bad, cards


def main():
    parsed = {}
    for p in pages():
        pr = P()
        pr.feed(open(p, encoding='utf-8').read())
        parsed[p] = pr
    broken_files, broken_anchors, broken_idrefs, dup_ids, external_fonts = [], [], [], [], []
    nref = 0
    for p, pr in parsed.items():
        rel = os.path.relpath(p, SITE)
        seen = set()
        for i in pr.ids:
            if i in seen:
                dup_ids.append((rel, i))
            seen.add(i)
        for kind, i in pr.idrefs:
            if i not in seen and f'id="{i}"' not in pr.script:
                broken_idrefs.append((rel, kind, i))
        for kind, ref in pr.refs:
            site_abs = ref.startswith(BASE)
            if site_abs:
                ref = ref[len(BASE):] or 'index.html'
            elif ref.startswith(SKIP):
                if 'fonts.googleapis.com' in ref or 'fonts.gstatic.com' in ref:
                    external_fonts.append((rel, ref))
                continue
            nref += 1
            u = urlsplit(ref)
            path, frag = unquote(u.path), u.fragment
            if path == '':
                target = p
            else:
                target = os.path.normpath(os.path.join(SITE if site_abs else os.path.dirname(p), path))
                if path.endswith('/'):
                    target = os.path.join(target, 'index.html')
            if not (target.startswith(SITE) and os.path.isfile(target)):
                broken_files.append((rel, kind, ref))
                continue
            if frag and frag != 'top' and target.endswith('.html'):
                if target not in parsed:
                    pr2 = P(); pr2.feed(open(target, encoding='utf-8').read()); parsed[target] = pr2
                if frag not in parsed[target].ids:
                    broken_anchors.append((rel, ref))
    # css url()
    css = open(os.path.join(SITE, 'style.css'), encoding='utf-8').read()
    css_broken = []
    for m in re.finditer(r'url\(["\']?([^)"\']+)["\']?\)', css):
        u = m.group(1)
        if u.startswith(SKIP):
            if 'fonts.g' in u:
                external_fonts.append(('style.css', u))
            continue
        if not os.path.isfile(os.path.join(SITE, u)):
            css_broken.append(u)
    # whole-site third-party font references, any file type
    for root, dirs, files in os.walk(SITE):
        dirs[:] = [d for d in dirs if d != '.git']
        for f in files:
            if f.endswith(('.html', '.css', '.js')):
                t = open(os.path.join(root, f), encoding='utf-8').read()
                if 'fonts.googleapis.com' in t or 'fonts.gstatic.com' in t:
                    external_fonts.append((os.path.relpath(os.path.join(root, f), SITE), 'font host string'))
    content = [p for p in pages() if '-demo' + os.sep not in p]
    shared_bad = shared_blocks_check(content)
    count_bad, ncards = tool_count_check()
    print(f'pages checked: {len(pages())}, internal references checked: {nref}')
    print(f'broken internal links: {len(broken_files)}')
    for x in broken_files: print('  ', x)
    print(f'broken #anchors: {len(broken_anchors)}')
    for x in broken_anchors: print('  ', x)
    print(f'broken aria id references: {len(broken_idrefs)}')
    for x in broken_idrefs: print('  ', x)
    print(f'duplicate ids: {len(dup_ids)}')
    for x in dup_ids: print('  ', x)
    print(f'broken css url(): {len(css_broken)}', css_broken)
    print(f'third-party font references: {len(set(external_fonts))}')
    for x in sorted(set(external_fonts)): print('  ', x)
    print(f'header, footer and symbol sprite not identical across {len(content)} content pages: {len(shared_bad)}')
    for x in shared_bad: print('  ', x)
    print(f'tool count word not matching the {ncards} tool cards: {len(count_bad)}')
    for x in count_bad: print('  ', x)
    bad = len(shared_bad) + len(count_bad) + len(broken_files) + len(broken_anchors) + len(broken_idrefs) + len(dup_ids) + len(css_broken) + len(set(external_fonts))
    sys.exit(1 if bad else 0)


main()

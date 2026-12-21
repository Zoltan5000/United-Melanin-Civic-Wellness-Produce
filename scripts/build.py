#!/usr/bin/env python3
"""Builds the site's HTML pages from pages/*.html bodies plus a shared header and footer.
Run: python3 scripts/build.py   (writes index.html etc. at the repo root)
Each page file starts with three lines: title, description, nav key; then '---', then the body."""
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
NAV = [
    ("home", "index.html", "Home", ""),
    ("pineapple", "pineapple.html", "Pineapple", ""),
    ("shelf", "shelf-stable.html", "Shelf-stable goods", ""),
    ("jar", "canned-jarred.html", "Canned and jarred", "nav-sub"),
    ("fresh", "other-goods.html", "Fresh produce", ""),
    ("fda", "fda-concerns.html", "Safety and FDA", ""),
    ("quote", "quote.html", "Request a quote", "nav-cta"),
]

HEAD = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} | World Class International</title>
<meta name="description" content="{desc}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..700&family=Public+Sans:ital,wght@0,400..700;1,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/site.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<div class="stripe" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span></div>
<div class="draft"><div class="wrap"><p><strong>Draft site.</strong> Prices, product availability and certifications are still being confirmed. Nothing here is a final offer.</p></div></div>
<header class="site-header">
  <div class="wrap">
    <a class="brand" href="index.html"><strong>World Class International</strong><span>United Melanations Civic Wellness Centers</span></a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
    <nav class="nav" id="site-nav" aria-label="Main">
      <ul>
{nav}
      </ul>
    </nav>
  </div>
</header>
<main id="main">
"""

FOOT = """</main>
<footer class="site-footer">
  <div class="wrap">
    <div>
      <h4>World Class International</h4>
      <p>Food from farms around Cape Coast, Ghana, for buyers on the U.S. East Coast. We work with a Ghana-based supplier who buys directly from farmers.</p>
      <p class="fine">Estimates on this site are not final prices or offers. Final pricing, shipping and customs costs are confirmed in writing after your consultation.</p>
    </div>
    <div>
      <h4>Products</h4>
      <ul>
        <li><a href="pineapple.html">Pineapple</a></li>
        <li><a href="shelf-stable.html">Shelf-stable goods</a></li>
        <li><a href="canned-jarred.html">Canned and jarred</a></li>
        <li><a href="other-goods.html">Fresh produce</a></li>
      </ul>
    </div>
    <div>
      <h4>Help</h4>
      <ul>
        <li><a href="quote.html">Request a quote</a></li>
        <li><a href="fda-concerns.html">Safety and FDA</a></li>
        <li>Terms of service (coming soon)</li>
        <li>Privacy policy (coming soon)</li>
      </ul>
    </div>
  </div>
</footer>
<script src="js/site.js"></script>
{scripts}
</body>
</html>
"""

def nav_html(active):
    out = []
    for key, href, label, cls in NAV:
        cur = ' aria-current="page"' if key == active else ""
        c = f' class="{cls}"' if cls else ""
        out.append(f'        <li{c}><a href="{href}"{cur}>{label}</a></li>')
    return "\n".join(out)

for src in sorted((ROOT / "pages").glob("*.html")):
    text = src.read_text()
    meta, body = text.split("\n---\n", 1)
    title, desc, key, *rest = meta.strip().split("\n")
    scripts = "\n".join(f'<script src="{s.strip()}"></script>' for s in (rest[0].split(",") if rest else []) if s.strip())
    html = HEAD.format(title=title, desc=desc, nav=nav_html(key)) + body + FOOT.format(scripts=scripts)
    (ROOT / src.name).write_text(html)
    print("built", src.name)

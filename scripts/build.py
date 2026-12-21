#!/usr/bin/env python3
"""Builds the site's HTML pages from pages/*.html bodies plus a shared header and footer.
Run: python3 scripts/build.py   (writes index.html etc. at the repo root)
Each page file starts with three lines: title, description, nav key; then '---', then the body."""
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
HOT = '<script type="module">const h=self.claude?.hot,$=i=>document.getElementById(i),v=e=>/checkbox|radio/.test(e.type)?e.checked:e.value,was={},t={},L=new Promise(r=>addEventListener(\'DOMContentLoaded\',r)).then(()=>document.querySelectorAll(\'input,textarea,select\').forEach(e=>{if(/^[cr]|-o/.test(e.type)||!/[^a-z](file|select-m.*|pass(wd|words?|code|phrase|port)?|pwd|[a-z]*(secret|token)|(api|private)[\\W_]*keys?|cc(n.*)?|(credit|debit)?card(n.*)?|cv[vc]|security[\\W_]*(code|num.*)|ssn|iban|pin(code)?|t?otp|(account|routing)[\\W_]*n(um(ber)?|o)|one-time)[^a-z]/i.test([\'\',e.type,e.id,e.name,e.autocomplete,e.ariaLabel,e.placeholder,e.labels?.[0]?.textContent,\'\'].join().replace(/[A-Z]+/g,c=>\' \'+c)))was[e.id]=v(e)}));let n=0;for(const x of[\'keydown\',\'pointerdown\'])addEventListener(x,e=>e.isTrusted&&(n=0),true);addEventListener(\'input\',e=>{t[e.target.id]=1;h?.snapshot(()=>({_:Object.keys(t).filter(i=>i in was&&$(i)).map(i=>[i,was[i],v($(i))]),n:n+1}))},true);h?.ready(async d=>{await L;if((n=d.n|0)<9)d._?.forEach(([i,a,b])=>{const e=$(i),c=e&&v(e);if(e&&was[i]===a&&c!==b)if(b===!!b)e.click();else if(e.value=b,e.value!==b)e.value=c;else for(const x of[\'input\',\'change\'])e.dispatchEvent(new Event(x,{bubbles:true}))})})</script>'

NAV = [
    ("home", "index.html", "Home", ""),
    ("pineapple", "pineapple.html", "Pineapple", ""),
    ("shelf", "shelf-stable.html", "Shelf-stable", ""),
    ("jar", "canned-jarred.html", "Canned and jarred", "nav-sub"),
    ("fresh", "other-goods.html", "Fresh produce", ""),
    ("logistics", "logistics.html", "Seasons and shipping", ""),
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
<meta name="claude:search" content="A draft website for World Class International, a business that helps East Coast buyers order pineapples and Ghanaian pantry goods from farms around Cape Coast, Ghana. Visitors read product and food-safety information, estimate a pineapple order with a tiered price bar and cost breakdown, and request a consultation. White and royal blue with warm brown accents.">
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
      <p>Food from farms around Cape Coast, Ghana, for buyers on the U.S. East Coast. We work directly with small farms in Ghana and oversee packing on the ground.</p>
      <p class="fine">All orders depend on harvest availability. Supply each season is limited and filled first come, first served.</p>
      <p class="fine">Estimates on this site are not final prices or offers. Final pricing, shipping and customs costs are confirmed in writing after your consultation.</p>
    </div>
    <div>
      <h4>Products</h4>
      <ul>
        <li><a href="pineapple.html">Pineapple</a></li>
        <li><a href="shelf-stable.html">Shelf-stable goods</a></li>
        <li><a href="canned-jarred.html">Canned and jarred</a></li>
        <li><a href="other-goods.html">Fresh produce</a></li>
        <li><a href="logistics.html">Seasons and shipping</a></li>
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
{hot}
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
    hot = HOT if "<input" in body else ""
    html = HEAD.format(title=title, desc=desc, nav=nav_html(key)) + body + FOOT.format(scripts=scripts, hot=hot)
    (ROOT / src.name).write_text(html)
    print("built", src.name)

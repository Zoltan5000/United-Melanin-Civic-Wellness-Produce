# African Produce Logistics and Production Services

Website for price estimates, product information and consultation requests for produce from small farms in Ghana, shipped to the U.S. East Coast.

## Site

A static site with no framework. Open `index.html` in a browser to view it.

| Page | File |
|---|---|
| Home | `index.html` |
| Fresh produce | `other-goods.html` |
| Price estimates | `estimate.html` |
| Shelf-stable goods | `shelf-stable.html` |
| Canned and jarred | `canned-jarred.html` |
| Seasons and shipping | `logistics.html` |
| Food safety | `fda-concerns.html` |
| Request a quote | `quote.html` |
| Terms of use / Privacy policy | `terms.html`, `privacy.html` |

**Editing pages:** edit the files in `pages/`, then run `python3 scripts/build.py`. It adds the shared header and footer and writes the root `.html` files. Don't edit the root `.html` files directly.

**Changing prices:** edit `js/pricing.js`. A fee set to `null` shows as "Set at consultation".

**Quote form:** not connected yet. It needs a Formspree form ID.

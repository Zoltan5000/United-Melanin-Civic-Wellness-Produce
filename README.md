# United-Melanin-Civic-Wellness-Produce

Website for price estimates, product information, and consultation requests for Ghanaian farm goods shipped to the U.S. East Coast.

- [Research notes](docs/research.md): similar businesses, regulatory map, pricing data
- [Buyer profile](docs/buyer-profile.md): who buys, what they need, what it means for the site
- [Ask the owner: first round](docs/ask-the-owner.md): the most important questions: Part A to finish the site, Part B before the first shipment
- [Open questions](docs/open-questions.md): running list of decisions we need from the owner

## Site

A static site with no framework. Open `index.html` in a browser to view it.

| Page | File |
|---|---|
| Home | `index.html` |
| Price estimates (pineapple, watermelon, coconut) | `estimate.html` |
| Shelf-stable goods | `shelf-stable.html` |
| Canned and jarred (under shelf-stable) | `canned-jarred.html` |
| Fresh produce (other goods) | `other-goods.html` |
| Seasons and shipping | `logistics.html` |
| Safety and FDA concerns | `fda-concerns.html` |
| Request a quote | `quote.html` |

**Editing pages:** edit the files in `pages/`, then run `python3 scripts/build.py`. It adds the shared header and footer and writes the root `.html` files. Don't edit the root `.html` files directly.

**Changing prices:** edit `js/pricing.js`. A fee set to `null` shows as "Set at consultation".

The quote form isn't connected to email yet (see `docs/open-questions.md`, W2).

**Preview link (private, owner only):** https://claude.ai/artifact/1HNdbwyUW9jtJUnoHaRYTa. This is not a public website yet.

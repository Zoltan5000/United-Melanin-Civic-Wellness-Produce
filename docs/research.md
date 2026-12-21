# Research: Ghana → U.S. East Coast food import website

_Started 2026-12-21. Working notes. This is not legal advice. Every regulatory point here needs to be confirmed with a licensed U.S. customs broker and/or a food-import attorney before launch._

## 1. What we're building (as understood so far)

- A website where buyers can:
  1. read information about products sourced from Ghanaian farms through a **third-party supplier** that works directly with farmers,
  2. get a **price estimate** (from the tiers in the pricing PDF),
  3. **request a consultation** (phone, video, or in person; $99 fee, negotiable).
- Route: Ghana (Cape Coast area / "Cape Coastal farms of West Africa") → U.S. East Coast port → buyers along the **East Coast** (updated 2026-12-21: scope widened from NYC only).
- Brand on the PDF: **World Class International: United Melanations Civic Wellness Centers**. The repo is named "United-Melanin-Civic-Wellness-Produce". See the questions list.

### Two product lines (they fall under different rules)

| Line | Items | Main regulators |
|---|---|---|
| **A. Fresh produce** (from the PDF) | Pineapples, cassava, coconuts, plantains | USDA APHIS (plant health), FDA, CBP |
| **B. Shelf-stable pantry goods** (from the chat) | Dried cassava, gari, flours and porridges, roasted nuts and snacks, red palm oil, palm kernel oil, coconut oil, honey, shito, groundnut paste, egusi powder, agushie, ginger and garlic paste, tomato stew base, canned beans, canned tomato sauces, soup seasonings, dried prekese and spices | FDA, CBP |

Note: the chat calls Line B "perishable", but most of it is shelf-stable. That matters for shipping, cold chain, and which rules apply.

## 2. Similar businesses: what exists

No one we found does exactly this: farmer-direct Ghanaian goods, a quote/consultation model, and an East Coast focus. The nearby models are:

| Model | Examples | What to borrow / avoid |
|---|---|---|
| U.S. online West African grocery (retail, ships nationwide) | My Sasun African Market (24-hour delivery claims), NigerianFoods.com | Product pages with clear photos, origin, and how each item is used. Avoid unverifiable speed claims. |
| NYC African/Caribbean wholesale distributors | Listings on Food Co Directory, REKKI (NYC African wholesalers) | B2B buyers (stores, restaurants) expect a price list, minimum order, delivery area, and terms. |
| Ghana-side B2B export marketplaces | Tridge (Ghana supplier directory), EximNext ("Request Quotation", palm oil minimum order 20 metric tons) | A "Request a quote" flow with quantity, Incoterms (FOB/CIF), and destination fields fits our consultation model. |
| East Coast African importers/distributors | Wilatta Imports (District Heights/Capitol Heights, MD: fresh, dry, frozen African foods), Aadji & Manten International (DMV wholesale importer, own brand Naakai Foods), a Cameroon-focused produce wholesaler in Jessup, MD | Possible competitors or wholesale customers. The Washington DC/MD/VA area has a large Ghanaian community. |
| Ghana exporters already shipping to NY/NJ | Richarry Imports & Exports (Accra → Newark), Heritage Fresh Foods (Accra → a Bronx consignee), per Panjiva/ImportGenius | Shows the Accra → Port Newark lane is active. These could be benchmarks or partners. |
| Wholesale brand on a marketplace | Ghana Raw on Faire | Branded, compliant labels are what get retail shelf space. |

Patterns worth copying:
- A **"Request a quote / consultation" form** that captures product, quantity, unit, size grade (small/medium/large), delivery ZIP or borough, timing, and buyer type (household, store, restaurant, nonprofit).
- **Transparent fee breakdown**: product, production/packaging, warehousing, ocean freight, customs/duties, and last-mile delivery, all shown as estimates.
- **Compliance badges only when they're real**: FDA facility registration numbers, USDA Organic certificate, lab test results.

## 3. Regulatory map (confirm each item)

### Federal, all food
- **FDA Food Facility Registration**: the Ghanaian manufacturer, processor, packer, or holder must be registered with FDA, renewed every even-numbered year.
- **FDA Prior Notice**: must be filed before every food shipment arrives.
- **FSVP (Foreign Supplier Verification Program)**: the U.S. importer must verify that the foreign supplier meets U.S. safety standards. **Someone has to be the FSVP importer. Who is it: us or the third party?**
- **CBP entry**: customs broker, importer of record, bond, HTS classification, duties.
- **Labeling** (21 CFR 101): English labels, ingredient list, net weight, Nutrition Facts (small-business exemptions may apply), name and address of manufacturer/distributor, country of origin.
- **Allergens (FALCPA, including sesame)**: groundnut paste, roasted nuts, and possibly shito (which often contains shrimp or fish) carry **major-allergen** declarations.

### FDA import alerts: high-risk items in our list
FDA's Ghana import-alert page lists alerts that can mean **Detention Without Physical Examination (DWPE)**:
- **16-74 / 16-119**: salted, dried, or smoked fish. **Shito** often contains dried fish or shrimp, so this needs review.
- **99-05**: raw agricultural products and pesticides.
- **45-02 / 2-1 (unsafe food additives/colors)**: relevant to **red palm oil**. Ghana's own FDA found Sudan IV dye in 70 of 306 palm oil samples (2023), and the UK has recalled Ghanaian palm oil for it. The supplier should provide **lab certificates showing no Sudan dye for each lot**.
- **Melon seeds and plantain seasoning from Ghana** have appeared in recent import-alert updates. **Egusi/agushie = melon seeds**, so this needs a direct check.
- **Aflatoxin**: groundnut paste, roasted nuts, and egusi need testing.
- **Spices (prekese, pepper)**: Salmonella import alerts are common for spices.
- **Cassava/gari**: cyanide limits should be confirmed by lab testing.

### Canned and jarred goods (LACF / acidified foods)
- **Canned beans** = low-acid canned food. **Canned tomato sauces, tomato stew base, shito, and ginger/garlic pastes** may be acidified foods.
- The foreign processor must register (**FCE number**) and file each scheduled process (**SID**) under 21 CFR 108/113/114. Without these, product is detained under **Import Alert 99-37**.
- This is one of the most common reasons small-producer canned goods get refused.

### Honey
- FDA requirements apply (adulteration and labeling). Some honey origins face antidumping duties. Check Ghana's status.

### Fresh produce (pineapple, cassava, coconut, plantain)
- **USDA APHIS** must authorize each fruit/vegetable from each country. Check the **FAVIR / ACIR database** for "from Ghana." Our search **did not find a Ghana fresh-pineapple authorization**. Other origins (Indonesia, Thailand, Philippines, Taiwan) needed specific rulemakings. **If Ghana pineapple isn't on FAVIR, it can't be imported fresh** without a new pest-risk process, which takes years.
- Possible import permit (PPQ 587/588), phytosanitary certificate from Ghana's PPRSD, and inspection at the port.
- Perishable timing: an ocean transit of roughly 3–4 weeks needs reefer containers and cold chain.

### "Organic" and "Non-GMO" claims (the PDF uses both)
- **"Organic"** can only be used if the farm and handlers are **certified under the USDA National Organic Program**. Since March 19, 2024 every imported organic shipment needs an **NOP Import Certificate**, and the **U.S. importer must be NOP-certified**. Without certification, the site must not say "organic." Fines per violation are significant.
- **"Non-GMO"**: no federal certification, but FDA/FTC rules on false or misleading claims apply. Third-party verification (for example, the Non-GMO Project) or careful wording is safer.

### Trade and tariffs
- **AGOA**: *Corrected 2026-12-21.* The Feb 2026 one-year renewal (through Dec 31, 2026) was followed by a **two-year extension through Dec 31, 2028**. The Senate passed it 90–6 on Aug 8, 2026, and the House 370–48 in early Sept 2026, in the Continuing Appropriations and Extensions Act, 2027, signed Sept 2, 2026. Ghana remains eligible. Still to confirm: the public law number on congress.gov, and whether other tariffs apply on top of AGOA.
- The 2025 universal ("reciprocal") tariff covered Ghana. Current rates must be confirmed per HTS code.
- **Who sets the duty rate, and when** (added 2026-12-21):
  - The rate that applies is the one **in effect on the date of entry** (19 CFR 141.69), not the date of the quote. So a quote can be wrong if tariffs change while goods are at sea.
  - The **importer of record** is legally responsible for classifying goods with "reasonable care" (Tariff Act sec. 484). CBP makes the final call.
  - A **licensed customs broker is not required** for an importer filing its own entries. It is required for anyone doing customs business *for someone else* (19 CFR Part 111). If we file entries on behalf of buyers, we need a license or a broker.
  - **Free CBP binding rulings** (19 CFR Part 177) can lock in a product's classification in writing. Worth doing once for pineapple and for each main pantry product.
  - Other federal fees on every ocean entry: **Merchandise Processing Fee** (0.3464% of value, with a minimum and maximum) and **Harbor Maintenance Fee** (0.125% of value). These belong in the "Shipping and customs" line.
  - **Common practice in quotes:** state the Incoterm (FOB, CIF, DDP), the HTS code and duty rate assumed, the date the rate was checked, and who pays if the rate changes or CBP reclassifies. This goes in the written quote and terms, not in marketing copy.

### East Coast scope: ports and state rules
- **Likely ports for Ghana cargo:** Port of NY/NJ (Newark/Elizabeth), Baltimore, Philadelphia, Norfolk (Virginia), Savannah, Charleston, Boston, Miami/Jacksonville. Carriers that serve Tema include Maersk, MSC, and CMA CGM. Freight sites quote roughly **18–28 days** of ocean transit, but these come from rate-marketing pages. Confirm with live carrier schedules.
- **Federal rules (FDA, USDA, CBP) are the same at every port.** State rules differ for **storing, repacking, and selling** food.
- **Each state where we warehouse, repack, or sell needs its own licensing check.** For example:
  - New York: Ag & Markets Article 28-D / 20-C / 19 (details below)
  - New Jersey: Dept. of Health food & cosmetic registration for wholesale food
  - Maryland: Dept. of Health food processor/distributor license
  - Georgia: Dept. of Agriculture food sales/manufacturing license
  - Pennsylvania, Virginia, Massachusetts, the Carolinas, Florida: similar Agriculture or Health department licenses
  (These are leads to confirm, not verified requirements.)
- **Sales tax:** each state taxes groceries and snacks differently. Shipping to buyers in several states may create tax obligations there.
- **Big Ghanaian-diaspora markets on the East Coast:** NYC (Bronx), New Jersey (Newark, Paterson), DC/Maryland/Virginia, Philadelphia, Atlanta, Worcester/Boston area. (General knowledge; confirm with census data before using as marketing facts.)

### New York State and City
- **NYS Agriculture & Markets**:
  - **Article 28-D** license: warehouse that stores or distributes packaged food.
  - **Article 20-C** license: anyone who **repacks, relabels, or processes** (for example, breaking bulk gari into retail bags).
  - **Article 19**: refrigerated warehouse.
- Likely also needed: NYC business registration, NYS sales tax registration (most groceries are exempt; snacks and candy often are not), and possibly DCWP rules if selling directly to consumers.
- **PACA license (USDA)**: may be required for dealing in fresh fruits and vegetables in wholesale quantities.

### Website and consumer-protection items
- **Price estimates must be clearly labeled as non-binding** and say what's excluded (freight, duties, and so on).
- **$99 consultation fee**: written terms covering what's included, refund/cancellation, and whether it's credited toward an order.
- "First come, first served" and urgency language must be truthful (FTC).
- Privacy policy (we collect names, phones, emails), terms of service, accessibility (ADA/WCAG), and secure payment through a processor (Stripe/Square). Don't store card data.
- If marketing to the "NON-GMO African American Networks," make sure no claim implies health benefits (that turns food into drug claims under FDA rules).

## 3b. Proposed route: Ghana → Tortola (BVI) → air freight to NYC

From the owner's email to a buyer: ship by sea from Ghana to Tortola, British Virgin Islands, "disperse the produce properly to other areas", then fly packaged produce to NYC on commercial airlines (JetBlue or Delta), with "a certain amount of weight cleared".

**Concerns to resolve before the site describes this route:**
- **AGOA direct-shipment rule.** AGOA rules of origin require goods to be imported directly from the beneficiary country into the U.S. (agoa.info summary listing 19 CFR 10.178a). Similar programs (GSP 19 CFR 10.175, ATPA 10.204) allow passing through another country only if goods stay under that country's customs control, don't enter its commerce, and aren't worked on there. Breaking bulk and "dispersing" in BVI likely breaks this, so normal U.S. duties would apply. *Confirm the exact 19 CFR 10.178a text with a broker.*
- **Country of origin stays Ghana** for USDA purposes. Fresh fruit admissibility is set by origin, so a BVI stop doesn't get around USDA approval. Re-export plant certificates (the BVI equivalent of PPQ 579) and BVI's own import rules may apply.
- **Passenger baggage is not a commercial channel.** CBP requires declaring all agricultural items in baggage, and APHIS restricts most fresh fruit even from the nearby U.S. Virgin Islands. Commercial produce must move as **air cargo** with a formal entry, FDA prior notice and USDA inspection.
- **Airlines.** JetBlue's cargo program (with Aeronex) books on JetBlue-operated flights at hubs like JFK, BOS, LAX and MCO. Tortola is served mainly by small regional carriers (for example, Tradewind interlines with JetBlue for passengers). Air cargo would most likely leave from San Juan, St. Thomas or Miami, not Tortola.
- **Cost.** Air freight costs far more per kilo than ocean freight, which matters when competing with Costa Rican pineapple.

The site currently describes only the direct sea route to an East Coast port. It will stay that way until the route is decided.

## 3c. Seasons and transit times (researched 2026-12-21)

**Pineapple in Ghana**
- Grown and harvested **year-round**. The site says the biggest harvests are "usually from about November to April".
- Sources disagree on the peak:
  - **November–April** (rain-fed peak): Export Ready Africa and others.
  - **March–July** for export MD2, with the June–September rainy season a poor time for quality (World Bank).
  - **February–August** for MD2 (trade table).
  - **September–March** (one Central Region exporter).
- Main varieties: **Sugarloaf, Smooth Cayenne, MD2**. The **Central Region** (where Cape Coast is) is the leading producer (University of Cape Coast thesis).
- The owner's farms may differ. Question S1 asks for their actual months.

**Cassava, plantain, coconut**
- No reliable month-by-month calendar found. Southern Ghana has two rainy seasons (roughly April–October major, November–March minor), and cassava and plantain can be harvested over much of the year.
- The site gives **no dates** for these.

**Ocean transit, Tema → New York**
- Aggregators range from **about 20 to 45 days** (CargoRouter ~20–26 days, Fluent Cargo ~45 days). Tema had severe congestion in August 2026, with about 7-day vessel waits (Kuehne+Nagel).
- The site now says **"about 3 to 6 weeks"** (was "3 to 4 weeks") and **"plan on 2 to 3 months"** from order to delivery.
- Confirm with Maersk or MSC reefer schedules.

## 4. Pricing data from the PDF

| Pineapple quantity | Price |
|---|---|
| 10,000+ units | $0.85 / unit |
| 2,500 – 9,999 | $1.35 / unit |
| Under 2,500 | priced by weight (per lb/kg), not yet given |

Extra fee categories: Production (land maintenance and packaging), Logistics (warehouse storage before and after shipping), Shipping and Customs (West Africa → U.S. East Coast). **No amounts given yet.**

No pricing yet for cassava, coconuts, plantains, or any Line B products.

## Sources
- Export Ready Africa, Ghana pineapple season data: https://exportready.africa/market-intelligence/african-pineapple-export-market-ghana-benin-cote-divoire-season-data/
- World Bank, Ghana pineapple study: https://documents1.worldbank.org/curated/en/788441468035966030/pdf/349970PAPER0GH0Pineapple0AFRwp93.pdf
- Agriculture & Food Security, climate and pineapple production in Ghana: https://agricultureandfoodsecurity.biomedcentral.com/articles/10.1186/s40066-017-0104-x
- University of Cape Coast thesis, pineapple cultivation: https://ir.ucc.edu.gh/xmlui/bitstream/handle/123456789/10357/MICHAEL%20AIDOO.pdf?sequence=3&isAllowed=y
- FreshPlaza, MD2 pineapple from Ghana: https://www.freshplaza.com/north-america/article/9758213/new-md2-pineapple-from-ghana-launches-in-markets-globally/
- Selina Wamucii, Ghana pineapples: https://www.selinawamucii.com/produce/fruits-and-vegetables/ghana-pineapples/
- FAO, Ghana agro-ecological zones: https://www.fao.org/3/a0013e/a0013e06.htm
- CargoRouter, Tema to New York: https://www.cargorouter.com/freight-shipping/Ghana/Tema/United-States/New-York/
- Fluent Cargo, Ghana to U.S. routes: https://www.fluentcargo.com/routes/ghana/united-states
- Kuehne+Nagel port updates, Aug 2026: https://mykn.kuehne-nagel.com/news/article/port-operational-updates-from-12-08-2026
- AGOA rules of origin summary: https://agoa.info/about-agoa/rules-of-origin.html
- CBP AGOA implementation instructions: https://cbp.gov/sites/default/files/documents/TBT-01-008%20AGOA%20Implementation%20Instructions.pdf
- eCFR 19 CFR Part 10, Subpart D: https://www.ecfr.gov/current/title-19/chapter-I/part-10/subpart-D
- 19 CFR 10.204 (ATPA "imported directly" definition, comparable wording): https://www.law.cornell.edu/cfr/text/19/10.204
- APHIS, plant export certificates (re-export PPQ 579): https://www.aphis.usda.gov/plant-export/certification
- APHIS, transit permits: https://www.aphis.usda.gov/plant-imports/transit-permits-plants-plant-products
- CBP, bringing agricultural products into the U.S.: https://cbp.gov/travel/clearing-cbp/bringing-agricultural-products-united-states
- APHIS, travel from Puerto Rico and USVI: https://direct.aphis.usda.gov/fr/node/2216
- JetBlue cargo: https://www.jetblue.com/help/cargo
- Cargo Facts, JetBlue cargo network: https://cargofacts.com/allposts/carriers/jetblue-expands-cargo-network/
- Airways, JetBlue–Tradewind interline: https://airwaysmag.com/new-post/jetblue-tradewind-interline-partnership
- ICC, Using Incoterms to manage tariff risks (2025): https://iccwbo.org/wp-content/uploads/sites/3/2025/04/2025.04_Using_Incoterms_to-Manage_Tariff_Risks.pdf
- Sheppard Mullin, allocation of tariff payments: https://www.sheppard.com/insights/blogs/understanding-the-allocation-of-tariff-payments
- Foley, tariffs and your contracts (importer of record): https://www.foley.com/insights/publications/2025/08/tariffs-and-your-contracts-importer-of-record/
- Hanson Bridgett, adjusting contracts for tariffs: https://hansonbridgett.com/publication/250421-0400-protecting-your-bottom-line
- Katten, tariff surcharge disclosures: https://katten.com/tips-for-companies-crafting-tariff-surcharge-disclosures
- Washington DOR, surcharges including tariffs (sales tax): https://dor.wa.gov/forms-publications/publications-subject/tax-topics/surcharges-including-tariffs
- eCFR 19 CFR 141.69, applicable rates of duty: https://www.ecfr.gov/current/title-19/chapter-I/part-141/subpart-E/section-141.69
- CBP, Reasonable Care (informed compliance): https://www.cbp.gov:443/sites/default/files/assets/documents/2020-Feb/icprescare2017revision.pdf
- CBP, Rulings program: https://www.cbp.gov/trade/rulings
- Everocean, DDP and importer of record: https://myeverocean.com/blog/ddp-shipping-usa-importer-of-record
- The Money Pocket, importer landed cost guide (MPF/HMF): https://www.themoneypocket.com/articles/importer-landed-cost-guide
- PPAI, Congress passes 2-year AGOA renewal: https://www.ppai.org/media-hub/house-passes-2-year-agoa-renewal/
- Ecofin Agency, AGOA through 2028: https://www.ecofinagency.com/news-industry/0309-58602-us-congress-extends-agoa-through-2028-awaiting-trump-s-signature
- CRS, AGOA overview: https://www.congress.gov/crs-product/IF10149
- Federal Register, Indonesia pineapple authorization (example of the approval process): https://www.federalregister.gov/documents/2025/05/29/2025-09657/notice-of-decision-to-authorize-the-importation-of-fresh-pineapple-ananas-comosus-fruit-from
- Wilatta Imports: https://producemarketguide.com/company/576627/wilatta-imports-llc
- Aadji & Manten International: https://visitmontgomery.com/directory/aadji-manten-international/
- Food Co Directory, MD African & Caribbean distributors: https://www.foodcodirectory.com/2022/04/md-african-caribbean-food.html
- Cogoport, Tema → New York rates: https://www.cogoport.com/rates/tema-sp-to-new-york-sp
- Maersk, Ghana export: https://www.maersk.com/local-information/africa/ghana/export
- Port of Baltimore direct ocean services: https://mpa.maryland.gov/Documents/BaltimoreOceanCarrierTradeLaneDirectService.pdf
- WC Shipping, US ↔ Ghana transit estimates: https://www.wcshipping.com/blog/how-long-to-ship-a-car-from-usa-to-ghana-realistic-timeline
- Food Co Directory, NY African & Caribbean distributors: https://www.foodcodirectory.com/2022/04/ny-caribbean-african-food.html?m=1
- REKKI, NYC African wholesalers: https://rekki.com/food-wholesalers/us/new-york/african?page=2
- Tridge, Ghana packaged-food suppliers: https://dir.tridge.com/suppliers/category-country/other-packaged-foods-ghana
- EximNext, Ghana palm oil (RFQ model): https://www.eximnext.com/product/crude-palm-oil-19
- Ghana Raw on Faire: https://www.faire.com/brand/b_5rtew6kwaj
- Richarry Imports & Exports (shipments): https://www.importgenius.com/suppliers/richarry-imports-exports
- Heritage Fresh Foods (shipments): https://www.importgenius.com/suppliers/heritage-fresh-foods
- My Sasun African Market: https://mysasun.com/blogs/bloglearning-bytes/how-to-buy-authentic-african-groceries-online-in-the-usa-my-sasan-s-guide?page=10
- TechCabal on NigerianFoods.com: https://techcabal.com/2014/12/15/nigerianfoods-get-nigerian-foodstuff-condiments-doorstep-across-us/
- FDA Import Alerts, Ghana: https://www.accessdata.fda.gov/cms_ia/country_GH.html
- STR trade report (Ghana melon seeds, plantain seasoning): https://www.strtrade.com/trade-news-resources/str-trade-report/july/import-alerts-cosmetics-medical-instruments-vapes-seafood-produce
- FDA Acidified & LACF: https://www.fda.gov/food/guidance-documents-regulatory-information-topic/acidified-and-low-acid-canned-foods
- FDA Import Alert 99-37: https://www.accessdata.fda.gov/cms_Ia/importalert_1131.html
- Ghana FDA on Sudan dye in palm oil: https://fdaghana.gov.gh/wp-content/uploads/2024/09/Palm-oil.pdf
- GhanaWeb on Sudan IV: https://ghanaweb.com/GhanaHomePage/health/EXPLAINER-What-is-Sudan-IV-dye-and-why-is-the-FDA-cautioning-Ghanaians-on-buying-palm-oil-1948726
- APHIS FAVIR: https://webarchive.library.unt.edu/web/20090304232301/http://www.aphis.usda.gov/favir/info.shtml
- eCFR 7 CFR 319 Subpart L (fruits and vegetables): https://www.ecfr.gov/current/title-7/subtitle-B/chapter-III/part-319/subpart-L
- USDA AMS NOP Import Certificates: https://www.ams.usda.gov/sites/default/files/media/FactSheetImportCertsLaunch.pdf
- Strengthening Organic Enforcement rule: https://www.federalregister.gov/documents/2023/01/19/2023-00702/national-organic-program-nop-strengthening-organic-enforcement
- USTR, Ghana: https://ustr.gov/countries-regions/africa/west-africa/ghana
- USTR, AGOA reauthorization statement (Feb 2026): https://ustr.gov/about/policy-offices/press-office/press-releases/2026/february/statement-ambassador-jamieson-greer-reauthorization-african-growth-and-opportunity-act
- GBC Ghana, one-year AGOA extension: https://www.gbcghanaonline.com/features/trump-signs-one-year-agoa-extension-with-retroactive-trade-benefits/2026/2/
- NYS Ag & Markets licensing: https://agriculture.ny.gov/food-business-licensing

## 3d. Watermelon and coconut pricing and shelf life (2026-12-21)
- U.S. wholesale watermelon is quoted by the bin or carton, usually by count, not per melon at retail. USDA shipping-point reports in 2025 showed 24-inch seedless bins (45 count) at about $154 to $290. That's roughly **$0.18 to $0.30 per pound** for bins of about 800 to 1,000 lb. The site's estimate ($0.20/lb, $0.15/lb at 1,000+) is our own figure, set to match the coconut volume drop. The owner must confirm it.
  - https://s3.amazonaws.com/barchart-news-store-prod/external_links/USDA/20251010-fvdtvmelon.pdf
  - https://s3.amazonaws.com/barchart-news-store-prod/external_links/USDA/20251107-fvdtvmelon.pdf
  - https://s3.amazonaws.com/barchart-news-store-prod/external_links/USDA/20251216-fvdtvmelon.pdf
- Watermelon storage life: about 14 days at 15°C (59°F), and up to 21 days at 7 to 10°C (45 to 50°F); chilling injury below 7°C. That is short next to a 3- to 6-week voyage. (UC Davis Postharvest Center: https://postharvest.ucdavis.edu/node/8006 ; National Watermelon Promotion Board: https://watermelon.org/foodservice/selection-and-storage)
- Exchange rate: about 11.8 to 12.6 cedis per US dollar in December 2026, depending on the channel. So 20 cedis is about $1.60 to $1.70. (https://www.modernghana.com/news/1554046/december-16-cedi-trades-at-gh1260-on-forex-mark.amp)

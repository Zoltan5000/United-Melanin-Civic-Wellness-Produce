// Pricing configuration. Edit this file when the owner confirms numbers with the farms.
// All prices are ESTIMATES from the owner's last visit to the farms (Dec 2026). The site
// says so next to every price and asks buyers to contact us for updated pricing.
// A value of null means "not confirmed yet": the site shows "Set at consultation".
//
// How tiers work (owner, Dec 2026): orders go in lots of 100, minimum about 300 pieces
// (negotiable). The price starts to drop at 500 and reaches the bulk price at `bulkFrom`.
// Between 500 and bulkFrom the site shows a price range, not a single number.
window.PRICING = {
  consultationFee: 99, // included in the buyer's first payment (owner decision)
  minOrder: 300,
  step: 100,
  dropStartsAt: 500,

  products: {
    pineapple: {
      name: "Pineapple", plural: "pineapples",
      base: 1.35,      // 300 to 499. Earlier owner tier; owner is remaking tiers (open-questions P8)
      bulk: 0.85,      // owner: "more than 2,000 will be around 85 cents"
      bulkFrom: 2000
    },
    coconut: {
      name: "Coconut", plural: "coconuts",
      base: 1.50,      // owner 2026-12-21: minimum 300 at about $1.50, includes packaging and transportation
      bulk: 0.85,      // owner, earlier: 1,000 or more at about $0.85
      bulkFrom: 1000,
      includes: "packaging and transportation"
    },
    watermelon: {
      name: "Watermelon", plural: "watermelons",
      baseLow: 2.50, baseHigh: 3.50, // owner 2026-12-21: minimum 300 at $2.50 to $3.50 depending on size
      // ~ $0.17/lb for a typical 15-20 lb melon; U.S. shipping-point bins ran ~$0.18-$0.30/lb in 2025 (USDA)
      sizeNote: "depending on size (about $0.17 per pound)",
      bulk: null,      // no bulk price given; site says "ask us"
      bulkFrom: 1000,
      includes: "packaging and transportation"
    }
  },

  // Fee categories listed in the PDF. Amounts not given yet.
  fees: [
    { key: "production", name: "Production", detail: "Land maintenance and packaging", amount: null },
    { key: "logistics", name: "Logistics", detail: "Storage before and after shipping", amount: null },
    { key: "shipping", name: "Shipping and customs", detail: "Container shipping, customs and port fees (any not already included)", amount: null },
    { key: "duties", name: "Import duties and tariffs", detail: "May be duty-free under AGOA, depending on the product and route. Your written quote shows the rate.", amount: null },
    { key: "delivery", name: "Delivery to you", detail: "Port or warehouse to your location", amount: null }
  ]
};

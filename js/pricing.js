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
      unit: "each",
      base: 1.35,      // 300 to 499. Earlier owner tier; confirm it still holds (see open-questions P8)
      bulk: 0.85,      // owner: "more than 2,000 will be around 85 cents"
      bulkFrom: 2000
    },
    coconut: {
      name: "Coconut", plural: "coconuts",
      unit: "each",
      base: 1.60,      // owner: about 20 cedis = about $1.60 at Dec 2026 rates (owner confirmed 2026-12-21)
      bulk: 0.85,      // owner: 1,000 or more
      bulkFrom: 1000
    },
    watermelon: {
      name: "Watermelon", plural: "watermelons",
      unit: "lb",      // U.S. wholesale watermelon is traded by weight (bins), so we price per pound
      base: 0.20,      // our estimate: below U.S. shipping-point bin prices of about $0.18-$0.30/lb (USDA, 2025)
      bulk: 0.15,      // same ~30% volume drop as coconuts
      bulkFrom: 1000,
      lbLow: 15, lbHigh: 20 // typical melon weight used to turn a count into pounds
    }
  },

  // Fee categories listed in the PDF. Amounts not given yet.
  fees: [
    { key: "production", name: "Production", detail: "Land maintenance and packaging", amount: null },
    { key: "logistics", name: "Logistics", detail: "Storage before and after shipping", amount: null },
    { key: "shipping", name: "Shipping and customs", detail: "Container shipping, customs and port fees", amount: null },
    { key: "duties", name: "Import duties and tariffs", detail: "May be duty-free under AGOA, depending on the product and route. Your written quote shows the rate.", amount: null },
    { key: "delivery", name: "Delivery to you", detail: "Port or warehouse to your location", amount: null }
  ]
};

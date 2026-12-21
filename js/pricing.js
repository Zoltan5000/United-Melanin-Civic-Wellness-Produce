// Pricing configuration. Edit this file when the owner confirms numbers with the farms.
// All prices are ESTIMATES from the owner's last visit to the farms (Dec 2026). The site
// says so next to every price and asks buyers to contact us for updated pricing.
// A value of null means "not confirmed yet": the site shows "Set at consultation".
//
// Tiers (owner, 2026-12-21): orders go in lots of 100, minimum about 300 (negotiable).
// Three estimated tiers for every product: 300-499, 500-999 and 1,000 or more.
// Pineapple's largest drop is to $0.85 at 1,000+. Coconut and watermelon tiers are scaled
// from pineapple's: the 500 tier is about 18% below the starting price, the 1,000 tier about 37% below.
window.PRICING = {
  consultationFee: 99, // included in the buyer's first payment (owner decision)
  minOrder: 300,
  step: 100,
  // Each product: tierStarts (where each price begins) and prices, each [low, high] per item
  // (low = high unless price depends on size).
  products: {
    pineapple: {
      name: "Pineapple", plural: "pineapples",
      tierStarts: [300, 500, 1000, 5000],
      prices: [[1.35, 1.35], [1.10, 1.10], [0.85, 0.85], [0.75, 0.75]] // 5,000+ scaled like coconut's (~10% below the 1,000 tier) // 1.35 earlier owner tier; 0.85 owner; 1.10 our midpoint estimate
    },
    coconut: {
      name: "Coconut", plural: "coconuts",
      tierStarts: [300, 500, 1000, 5000],
      prices: [[1.50, 1.50], [1.20, 1.20], [0.95, 0.95], [0.85, 0.85]], // 1.50 owner; 0.85 at 5,000+ owner; others scaled from pineapple
      includes: "packaging and transportation"
    },
    watermelon: {
      name: "Watermelon", plural: "watermelons",
      tierStarts: [300, 500, 1000, 5000],
      prices: [[2.50, 3.50], [2.00, 2.85], [1.60, 2.20], [1.45, 1.95]], // 2.50-3.50 by size, owner; others scaled from pineapple
      sizeNote: "depending on size",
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

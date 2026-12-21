// Pricing configuration. All prices are ESTIMATES; the site says so next to every price
// and asks buyers to contact us for updated pricing.
// A fee set to null shows as "Set at consultation".
// Orders go in lots of 100 (step), starting at minOrder.
window.PRICING = {
  consultationFee: 99, // included in the buyer's first payment
  minOrder: 300,
  step: 100,
  // Each product: tierStarts (where each price begins) and prices, each [low, high] per item
  // (low = high unless price depends on size).
  products: {
    pineapple: {
      name: "Pineapple", plural: "pineapples",
      tierStarts: [300, 500, 1000, 5000],
      prices: [[1.35, 1.35], [1.10, 1.10], [0.85, 0.85], [0.75, 0.75]]
    },
    coconut: {
      name: "Coconut", plural: "coconuts",
      tierStarts: [300, 500, 1000, 5000],
      prices: [[1.50, 1.50], [1.20, 1.20], [0.95, 0.95], [0.85, 0.85]],
      includes: "packaging and transportation"
    },
    watermelon: {
      name: "Watermelon", plural: "watermelons",
      tierStarts: [300, 500, 1000, 5000],
      prices: [[2.50, 3.50], [2.00, 2.85], [1.60, 2.20], [1.45, 1.95]],
      sizeNote: "depending on size",
      includes: "packaging and transportation"
    }
  },

  // Fee categories. Amounts not set yet.
  fees: [
    { key: "production", name: "Production", detail: "Land maintenance and packaging", amount: null },
    { key: "logistics", name: "Logistics", detail: "Storage before and after shipping", amount: null },
    { key: "shipping", name: "Shipping and customs", detail: "Container shipping, customs and port fees (any not already included)", amount: null },
    { key: "duties", name: "Import duties and tariffs", detail: "May be duty-free under AGOA, depending on the product and route. Your written quote shows the rate.", amount: null },
    { key: "delivery", name: "Delivery to you", detail: "Port or warehouse to your location", amount: null }
  ]
};

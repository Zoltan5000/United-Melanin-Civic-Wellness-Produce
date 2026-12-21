// Pricing configuration. Edit this file when the owner confirms numbers with the farms.
// A value of null means "not confirmed yet": the site shows "Set at consultation".
// Source: "Financial Details & Structure" PDF (Dec 2026).
window.PRICING = {
  consultationFee: 99, // credited toward the buyer's first order (owner decision 2026-12-21)
  pineapple: {
    tiers: [
      { min: 10000, max: Infinity, perUnit: 0.85, label: "10,000 or more" },
      { min: 2500, max: 9999, perUnit: 1.35, label: "2,500 to 9,999" },
      { min: 1, max: 2499, perUnit: null, perPound: null, label: "Under 2,500 (priced by weight)" }
    ],
    // Fee categories listed in the PDF. Amounts not given yet.
    fees: [
      { key: "production", name: "Production", detail: "Land maintenance and packaging", amount: null },
      { key: "logistics", name: "Logistics", detail: "Warehouse storage before and after shipping", amount: null },
      { key: "shipping", name: "Shipping and customs", detail: "Ghana to a U.S. East Coast port, customs entry and fees, port fees", amount: null },
      { key: "duties", name: "Import duties and tariffs", detail: "Usually duty-free under AGOA (through Dec 31, 2028). Other tariffs may apply. Your written quote shows the rate used.", amount: null },
      { key: "delivery", name: "Delivery to you", detail: "Port or warehouse to your location", amount: null }
    ]
  }
};

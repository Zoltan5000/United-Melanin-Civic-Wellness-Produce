// Price estimate for the main produce (pineapple, coconut, watermelon).
// Product cost comes from the estimate tiers in pricing.js; between the point where the
// price starts to drop and the bulk price, a range is shown. Fees without a confirmed
// amount are shown as "Set at consultation", never guessed.
(function () {
  var P = window.PRICING;
  var form = document.getElementById("estimate-form");
  if (!P || !form) return;

  var productInput = document.getElementById("product");
  var qtyInput = document.getElementById("qty");
  var qtyLabel = document.getElementById("qty-label");
  var qtyError = document.getElementById("qty-error");
  var marker = document.getElementById("marker");
  var zones = [document.querySelector(".t-base"), document.querySelector(".t-mid"), document.querySelector(".t-bulk")];
  var scale = document.querySelectorAll(".scale span");
  var out = {
    tier: document.getElementById("out-tier"),
    price: document.getElementById("out-price"),
    priceNote: document.getElementById("out-price-note"),
    ledger: document.getElementById("ledger-body"),
    nudge: document.getElementById("out-nudge"),
    quoteLink: document.getElementById("to-quote")
  };

  var money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
  var whole = new Intl.NumberFormat("en-US");
  var D = P.dropStartsAt;

  function rate(p, n) { return money.format(n) + (p.unit === "lb" ? "/lb" : " each"); }
  function range(a, b, fmt) { return Math.abs(a - b) < 0.005 ? fmt(a) : fmt(a) + " to " + fmt(b); }

  function row(name, detail, amountText, chip) {
    var tr = document.createElement("tr");
    var th = document.createElement("th");
    th.scope = "row"; th.textContent = name;
    if (detail) { var s = document.createElement("span"); s.className = "sub"; s.textContent = detail; th.appendChild(s); }
    tr.appendChild(th);
    var td = document.createElement("td");
    if (chip) { var c = document.createElement("span"); c.className = "chip pending"; c.textContent = amountText; td.appendChild(c); }
    else td.textContent = amountText;
    tr.appendChild(td);
    return tr;
  }

  // Draw the three zones for the chosen product.
  function drawTrack(p) {
    zones[0].innerHTML = "<b>" + rate(p, p.base) + "</b>" + whole.format(P.minOrder) + " to " + whole.format(D - 1);
    zones[1].innerHTML = "<b>Price drops</b>" + whole.format(D) + " to " + whole.format(p.bulkFrom - 1);
    zones[2].innerHTML = "<b>" + rate(p, p.bulk) + "</b>" + whole.format(p.bulkFrom) + " or more";
    scale[0].textContent = whole.format(P.minOrder);
    scale[1].textContent = whole.format(D);
    scale[2].textContent = whole.format(p.bulkFrom);
  }

  // Marker position: each zone has its own stretch of the track (20% / 40% / 40%).
  function position(p, q) {
    if (q < D) return (q - P.minOrder) / (D - P.minOrder) * 20;
    if (q < p.bulkFrom) return 20 + (q - D) / (p.bulkFrom - D) * 40;
    return 60 + Math.min((q - p.bulkFrom) / p.bulkFrom, 1) * 40;
  }

  function render() {
    var key = productInput.value;
    var p = P.products[key];
    drawTrack(p);
    qtyLabel.textContent = "How many " + p.plural + "?";

    var raw = qtyInput.value.trim();
    var q = Number(raw);
    var valid = raw !== "" && Number.isInteger(q) && q >= P.minOrder && q % P.step === 0;
    qtyInput.setAttribute("aria-invalid", valid ? "false" : "true");
    qtyError.hidden = valid;
    if (!valid) return;

    var tier = q < D ? 0 : q < p.bulkFrom ? 1 : 2;
    var priceLow = [p.base, p.bulk, p.bulk][tier];
    var priceHigh = [p.base, p.base, p.bulk][tier];
    var amtLow = p.unit === "lb" ? q * p.lbLow : q;
    var amtHigh = p.unit === "lb" ? q * p.lbHigh : q;
    var subLow = amtLow * priceLow, subHigh = amtHigh * priceHigh;

    marker.style.setProperty("--pos", position(p, q) + "%");
    marker.setAttribute("data-label", whole.format(q) + " " + p.plural);
    zones.forEach(function (z, i) { z.classList.toggle("active", i === tier); });

    out.tier.textContent = tier === 2 ? "Bulk price" : tier === 1 ? "Price starts to drop at " + whole.format(D) : "Standard price";
    out.price.textContent = range(subLow, subHigh, money.format);
    var perText = Math.abs(priceLow - priceHigh) < 0.005 ? rate(p, priceLow) : money.format(priceLow) + " to " + rate(p, priceHigh);
    var note = whole.format(q) + " " + p.plural + " at " + perText;
    if (p.unit === "lb") note += ", about " + whole.format(amtLow) + " to " + whole.format(amtHigh) + " lb (" + p.lbLow + " to " + p.lbHigh + " lb per melon)";
    out.priceNote.textContent = note + ", before fees.";

    out.ledger.innerHTML = "";
    out.ledger.appendChild(row(p.name + " (estimate)", note, range(subLow, subHigh, money.format)));
    var state = form.elements.state.value;
    P.fees.forEach(function (f) {
      var detail = f.key === "delivery" && state ? "Port or warehouse to " + state : f.detail;
      out.ledger.appendChild(row(f.name, detail, "Set at consultation", true));
    });
    out.ledger.appendChild(row("Consultation", "Included in your first payment", money.format(P.consultationFee)));
    var tot = row("Total so far", "", range(subLow, subHigh, money.format) + " + fees");
    tot.className = "total";
    out.ledger.appendChild(tot);

    if (tier < 2) {
      out.nudge.hidden = false;
      out.nudge.textContent = "At " + whole.format(p.bulkFrom) + " or more, the estimate is " + rate(p, p.bulk) + ".";
    } else out.nudge.hidden = true;

    var params = new URLSearchParams({ product: p.name, qty: String(q), state: state });
    out.quoteLink.href = "quote.html?" + params.toString();
  }

  // Allow links like estimate.html?product=coconut
  var pre = new URLSearchParams(location.search).get("product");
  if (pre && P.products[pre]) productInput.value = pre;

  form.addEventListener("input", render);
  form.addEventListener("submit", function (e) { e.preventDefault(); render(); });
  render();
})();

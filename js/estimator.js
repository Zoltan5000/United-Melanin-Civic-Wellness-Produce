// Pineapple estimate: product cost from the PDF tiers, plus a line for each fee.
// Fees without a confirmed amount are shown as "Set at consultation", never guessed.
(function () {
  var P = window.PRICING;
  var form = document.getElementById("estimate-form");
  if (!P || !form) return;

  var qtyInput = document.getElementById("qty");
  var qtyError = document.getElementById("qty-error");
  var marker = document.getElementById("marker");
  var zones = { weight: document.querySelector(".t-weight"), mid: document.querySelector(".t-mid"), bulk: document.querySelector(".t-bulk") };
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
  var SCALE_MAX = 15000; // the track shows 0 to 15,000 units

  function tierFor(q) {
    for (var i = 0; i < P.pineapple.tiers.length; i++) {
      var t = P.pineapple.tiers[i];
      if (q >= t.min && q <= t.max) return t;
    }
    return null;
  }

  function val(name) {
    var el = form.elements[name];
    if (!el) return "";
    if (el.length && !el.tagName) { // radio group
      for (var i = 0; i < el.length; i++) if (el[i].checked) return el[i].value;
      return "";
    }
    return el.value;
  }

  function cell(text, sub) {
    var td = document.createElement("td");
    td.textContent = text;
    if (sub) { var s = document.createElement("span"); s.className = "sub"; s.textContent = sub; td.appendChild(s); }
    return td;
  }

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

  function render() {
    var raw = qtyInput.value.trim();
    var q = Number(raw);
    var valid = raw !== "" && Number.isInteger(q) && q >= 1;
    qtyInput.setAttribute("aria-invalid", valid ? "false" : "true");
    qtyError.hidden = valid;
    if (!valid) return;

    var t = tierFor(q);
    var pos = Math.min(q, SCALE_MAX) / SCALE_MAX * 100;
    marker.style.setProperty("--pos", pos + "%");
    marker.setAttribute("data-label", whole.format(q) + (q > SCALE_MAX ? "+" : "") + " units");
    zones.weight.classList.toggle("active", q < 2500);
    zones.mid.classList.toggle("active", q >= 2500 && q < 10000);
    zones.bulk.classList.toggle("active", q >= 10000);

    out.tier.textContent = t.label;
    out.ledger.innerHTML = "";
    var subtotal = null;

    if (t.perUnit != null) {
      subtotal = q * t.perUnit;
      out.price.textContent = money.format(subtotal);
      out.priceNote.textContent = whole.format(q) + " pineapples at " + money.format(t.perUnit) + " each, before fees.";
      out.ledger.appendChild(row("Pineapples", whole.format(q) + " × " + money.format(t.perUnit), money.format(subtotal)));
    } else {
      out.price.textContent = "Priced by weight";
      out.priceNote.textContent = "Orders under 2,500 are priced per pound or kilo. The rate is set at your consultation.";
      out.ledger.appendChild(row("Pineapples", whole.format(q) + " units, priced by weight", "Set at consultation", true));
    }

    var size = val("size");
    var state = val("state");
    P.pineapple.fees.forEach(function (f) {
      var detail = f.detail;
      if (f.key === "delivery" && state) detail = "Port or warehouse to " + state;
      if (f.amount == null) out.ledger.appendChild(row(f.name, detail, "Set at consultation", true));
      else { subtotal = (subtotal || 0) + f.amount; out.ledger.appendChild(row(f.name, detail, money.format(f.amount))); }
    });
    out.ledger.appendChild(row("Consultation", "Paid before your consultation, then credited toward your first order.", money.format(P.consultationFee)));

    var tot = document.createElement("tr");
    tot.className = "total";
    var th = document.createElement("th"); th.scope = "row"; th.textContent = "Known so far";
    tot.appendChild(th);
    tot.appendChild(cell(subtotal != null ? money.format(subtotal) + " + fees" : "Set at consultation"));
    out.ledger.appendChild(tot);

    // The PDF's tiers make 10,000 units cost less in total than 9,999. Say so plainly.
    if (q >= 2500 && q < 10000) {
      var bulkTotal = 10000 * 0.85;
      if (bulkTotal < subtotal) {
        out.nudge.hidden = false;
        out.nudge.textContent = "Note: 10,000 pineapples cost " + money.format(bulkTotal) +
          " at the bulk rate, which is less than your " + whole.format(q) + " at " + money.format(subtotal) + ". Ask about this at your consultation.";
      } else out.nudge.hidden = true;
    } else out.nudge.hidden = true;

    var params = new URLSearchParams({ product: "Pineapple", qty: String(q), size: size, state: state });
    out.quoteLink.href = "quote.html?" + params.toString();
  }

  form.addEventListener("input", render);
  form.addEventListener("submit", function (e) { e.preventDefault(); render(); });
  render();
})();

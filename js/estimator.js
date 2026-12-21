// Price estimate for the main produce (pineapple, coconut, watermelon), all per item.
// Product cost comes from the three estimate tiers in pricing.js. Fees without a confirmed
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
  var track = document.querySelector(".track");
  var scaleEl = document.querySelector(".scale");
  var zones = [];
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
  var T, LABELS; // set per product in drawTrack

  function each(pr) { return (pr[0] === pr[1] ? money.format(pr[0]) : money.format(pr[0]) + " to " + money.format(pr[1])) + " each"; }
  function range(a, b) { return Math.abs(a - b) < 0.005 ? money.format(a) : money.format(a) + " to " + money.format(b); }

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

  // Draw one zone per tier for the chosen product.
  function drawTrack(p) {
    T = p.tierStarts;
    var n = T.length;
    LABELS = T.map(function (t, i) { return i < n - 1 ? whole.format(t) + " to " + whole.format(T[i + 1] - 1) : whole.format(t) + " or more"; });
    zones.forEach(function (z) { z.remove(); });
    zones = T.map(function (t, i) {
      var z = document.createElement("div");
      z.className = "zone " + (i === 0 ? "t-base" : i === n - 1 ? "t-bulk" : i === 1 ? "t-mid" : "t-mid2");
      z.innerHTML = "<b>" + each(p.prices[i]) + "</b>" + LABELS[i];
      track.insertBefore(z, marker);
      return z;
    });
    track.style.gridTemplateColumns = scaleEl.style.gridTemplateColumns = "repeat(" + n + ", 1fr)";
    scaleEl.innerHTML = "";
    T.forEach(function (t) { var sp = document.createElement("span"); sp.textContent = whole.format(t); scaleEl.appendChild(sp); });
  }

  // Marker position: each zone is an equal share of the track; the last runs to twice its start.
  function position(q) {
    var n = T.length, w = 100 / n;
    for (var i = 0; i < n - 1; i++) if (q < T[i + 1]) return i * w + (q - T[i]) / (T[i + 1] - T[i]) * w;
    return (n - 1) * w + Math.min((q - T[n - 1]) / T[n - 1], 1) * w;
  }

  function render() {
    var p = P.products[productInput.value];
    drawTrack(p);
    qtyLabel.textContent = "How many " + p.plural + "?";

    var raw = qtyInput.value.trim();
    var q = Number(raw);
    var valid = raw !== "" && Number.isInteger(q) && q >= P.minOrder && q % P.step === 0;
    qtyInput.setAttribute("aria-invalid", valid ? "false" : "true");
    qtyError.hidden = valid;
    if (!valid) return;

    var tier = 0;
    while (tier < T.length - 1 && q >= T[tier + 1]) tier++;
    var pr = p.prices[tier];
    var totalText = range(q * pr[0], q * pr[1]);

    var pos = position(q);
    marker.style.setProperty("--pos", pos + "%");
    marker.classList.toggle("at-start", pos < 12);
    marker.classList.toggle("at-end", pos > 88);
    marker.setAttribute("data-label", whole.format(q) + " " + p.plural);
    zones.forEach(function (z, i) { z.classList.toggle("active", i === tier); });

    out.tier.textContent = "Tier: " + LABELS[tier];
    out.price.textContent = totalText;
    var note = whole.format(q) + " " + p.plural + " at " + each(pr) + (p.sizeNote ? ", " + p.sizeNote : "");
    out.priceNote.textContent = note + (p.includes ? ". Includes " + p.includes + "." : ", before fees.");

    out.ledger.innerHTML = "";
    out.ledger.appendChild(row(p.name + " (estimate)", note + (p.includes ? ". Includes " + p.includes : ""), totalText));
    var state = form.elements.state.value;
    P.fees.forEach(function (f) {
      if (p.includes && f.key === "production") return; // packaging is in the product price
      var detail = f.key === "delivery" && state ? "Port or warehouse to " + state : f.detail;
      out.ledger.appendChild(row(f.name, detail, "Set at consultation", true));
    });
    out.ledger.appendChild(row("Consultation", "Included in your first payment", money.format(P.consultationFee)));
    var tot = row("Total so far", "", totalText + " + fees");
    tot.className = "total";
    out.ledger.appendChild(tot);

    if (tier < T.length - 1) {
      var next = p.prices[tier + 1];
      out.nudge.hidden = false;
      out.nudge.textContent = "At " + whole.format(T[tier + 1]) + " or more, the estimate drops to " + each(next) + ".";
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

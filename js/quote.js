// Consultation / quote request form.
// Not connected to a backend yet: on submit it checks the fields and shows a summary
// the visitor can copy. Connect a form service before launch (see docs/open-questions.md).
(function () {
  var form = document.getElementById("quote-form");
  if (!form) return;

  // Prefill from the pineapple estimator link
  var params = new URLSearchParams(location.search);
  ["product", "qty", "size", "state", "buyer", "harvest"].forEach(function (k) {
    var v = params.get(k);
    var el = form.elements[k];
    if (v && el) el.value = v;
  });

  var required = ["name", "email", "phone", "buyer", "product", "qty", "state", "contact"];

  function fieldValue(el) {
    if (el.length && !el.tagName) {
      for (var i = 0; i < el.length; i++) if (el[i].checked) return el[i].value;
      return "";
    }
    if (el.type === "checkbox") return el.checked ? "yes" : "";
    return el.value.trim();
  }

  function setError(name, msg) {
    var err = document.getElementById(name + "-error");
    var el = form.elements[name];
    var target = el && el.tagName ? el : null;
    if (err) { err.textContent = msg || ""; err.hidden = !msg; }
    if (target) target.setAttribute("aria-invalid", msg ? "true" : "false");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var firstBad = null;
    var messages = {
      name: "Enter your name.",
      email: "Enter an email address, like name@example.com.",
      phone: "Enter a phone number so we can schedule your consultation.",
      buyer: "Choose who is buying.",
      product: "Choose a product.",
      qty: "Enter a quantity of 1 or more.",
      state: "Choose the state for delivery.",
      contact: "Choose how you'd like to meet."
    };
    required.forEach(function (n) {
      var v = fieldValue(form.elements[n]);
      var bad = !v;
      if (n === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) bad = true;
      if (n === "qty" && v && !(Number(v) >= 1)) bad = true;
      setError(n, bad ? messages[n] : "");
      if (bad && !firstBad) firstBad = n;
    });
    var agree = form.elements.agree;
    setError("agree", agree.checked ? "" : "Confirm you understand estimates are not final prices.");
    if (!agree.checked && !firstBad) firstBad = "agree";

    if (firstBad) {
      var el = form.elements[firstBad];
      (el.tagName ? el : el[0]).focus();
      return;
    }

    var lines = [
      "Name: " + fieldValue(form.elements.name),
      "Business: " + (fieldValue(form.elements.business) || "-"),
      "Email: " + fieldValue(form.elements.email),
      "Phone: " + fieldValue(form.elements.phone),
      "Buyer type: " + fieldValue(form.elements.buyer),
      "Product: " + fieldValue(form.elements.product),
      "Quantity: " + fieldValue(form.elements.qty) + " " + fieldValue(form.elements.unit),
      "Size grade: " + (fieldValue(form.elements.size) || "-"),
      "Deliver to: " + (fieldValue(form.elements.city) ? fieldValue(form.elements.city) + ", " : "") + fieldValue(form.elements.state),
      "Harvest: " + fieldValue(form.elements.harvest),
      "Needed by: " + (fieldValue(form.elements.date) || "-"),
      "Consultation: " + fieldValue(form.elements.contact),
      "Notes: " + (fieldValue(form.elements.notes) || "-")
    ];
    var box = document.getElementById("confirm");
    document.getElementById("confirm-text").textContent = lines.join("\n");
    box.hidden = false;
    form.hidden = true;
    box.focus();
  });

  document.getElementById("edit-request").addEventListener("click", function () {
    document.getElementById("confirm").hidden = true;
    form.hidden = false;
    form.elements.name.focus();
  });
})();

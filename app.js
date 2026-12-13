(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const inputs = ["amount", "rate", "years", "extra"].map($);
  const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

  function duration(months) {
    const y = Math.floor(months / 12);
    const m = months % 12;
    const parts = [];
    if (y) parts.push(y + (y === 1 ? " yr" : " yrs"));
    if (m) parts.push(m + " mo");
    return parts.join(" ") || "0 mo";
  }

  function render() {
    const amount = Number($("amount").value);
    const rate = Number($("rate").value);
    const months = Number($("years").value) * 12;
    const extra = Number($("extra").value);

    $("amountOut").textContent = inr.format(amount);
    $("rateOut").textContent = rate.toFixed(2) + "%";
    $("yearsOut").textContent = $("years").value;
    $("extraOut").textContent = inr.format(extra);

    const base = EMI.summarize(EMI.schedule(amount, rate, months, 0));
    const rows = EMI.schedule(amount, rate, months, extra);
    const sum = EMI.summarize(rows);

    $("emi").textContent = inr.format(EMI.emi(amount, rate, months));
    $("interest").textContent = inr.format(sum.totalInterest);
    $("total").textContent = inr.format(sum.totalPaid);
    $("tenure").textContent = duration(sum.months);

    const pShare = sum.totalPaid > 0 ? (amount / sum.totalPaid) * 100 : 100;
    $("barPrincipal").style.width = pShare + "%";
    $("barInterest").style.width = 100 - pShare + "%";

    const saved = base.totalInterest - sum.totalInterest;
    if (extra > 0 && saved > 1) {
      $("savings").hidden = false;
      $("savings").textContent =
        "Paying " + inr.format(extra) + " extra each month saves " + inr.format(saved) +
        " in interest and finishes " + duration(base.months - sum.months) + " sooner.";
    } else {
      $("savings").hidden = true;
    }

    $("rows").innerHTML = EMI.yearly(rows)
      .map((y) =>
        "<tr><td>" + y.year + "</td><td>" + inr.format(y.principal) + "</td><td>" +
        inr.format(y.interest) + "</td><td>" + inr.format(y.balance) + "</td></tr>")
      .join("");
  }

  inputs.forEach((el) => el.addEventListener("input", render));
  render();
})();

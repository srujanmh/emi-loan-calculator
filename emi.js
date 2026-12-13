/**
 * Loan math: EMI, amortization schedule and prepayment savings.
 * Works in the browser (window.EMI) and in Node (module.exports).
 */
(function (root) {
  "use strict";

  /** Monthly EMI for principal P, annual rate (percent) and tenure in months. */
  function emi(principal, annualRate, months) {
    if (!(principal > 0) || !(months > 0)) return 0;
    const r = annualRate / 12 / 100;
    if (r === 0) return principal / months;
    const f = Math.pow(1 + r, months);
    return (principal * r * f) / (f - 1);
  }

  /**
   * Month-by-month schedule. Optional `extra` is paid toward principal every
   * month, which shortens the loan.
   */
  function schedule(principal, annualRate, months, extra) {
    extra = extra > 0 ? extra : 0;
    const r = annualRate / 12 / 100;
    const payment = emi(principal, annualRate, months);
    const rows = [];
    let balance = principal;
    let month = 0;
    while (balance > 0.005 && month < months) {
      month += 1;
      const interest = balance * r;
      let principalPaid = Math.min(payment - interest + extra, balance);
      balance -= principalPaid;
      if (balance < 0.005) balance = 0;
      rows.push({
        month: month,
        payment: interest + principalPaid,
        interest: interest,
        principal: principalPaid,
        balance: balance,
      });
    }
    return rows;
  }

  /** Totals for a schedule. */
  function summarize(rows) {
    let interest = 0;
    let paid = 0;
    for (const row of rows) {
      interest += row.interest;
      paid += row.payment;
    }
    return { months: rows.length, totalInterest: interest, totalPaid: paid };
  }

  /** Group a schedule into years for a compact table. */
  function yearly(rows) {
    const years = [];
    rows.forEach(function (row, i) {
      const y = Math.floor(i / 12);
      if (!years[y]) years[y] = { year: y + 1, interest: 0, principal: 0, balance: 0 };
      years[y].interest += row.interest;
      years[y].principal += row.principal;
      years[y].balance = row.balance;
    });
    return years;
  }

  const api = { emi: emi, schedule: schedule, summarize: summarize, yearly: yearly };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.EMI = api;
})(typeof window !== "undefined" ? window : this);

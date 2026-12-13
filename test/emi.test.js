// Run with: node --test
const test = require("node:test");
const assert = require("node:assert/strict");
const EMI = require("../emi.js");

const close = (a, b, eps = 0.01) => assert.ok(Math.abs(a - b) < eps, a + " != " + b);

test("EMI matches the standard formula", () => {
  // 10 lakh at 10% for 10 years -> 13,215.07 per month
  close(EMI.emi(1000000, 10, 120), 13215.07);
});

test("zero interest splits principal evenly", () => {
  close(EMI.emi(120000, 0, 12), 10000);
});

test("invalid input gives zero EMI", () => {
  assert.equal(EMI.emi(0, 8, 12), 0);
  assert.equal(EMI.emi(100000, 8, 0), 0);
});

test("schedule pays the loan off exactly", () => {
  const rows = EMI.schedule(500000, 9, 60, 0);
  assert.equal(rows.length, 60);
  assert.equal(rows[rows.length - 1].balance, 0);
  const principal = rows.reduce((s, r) => s + r.principal, 0);
  close(principal, 500000);
});

test("extra payments shorten the loan and cut interest", () => {
  const base = EMI.summarize(EMI.schedule(2500000, 8.5, 240, 0));
  const fast = EMI.summarize(EMI.schedule(2500000, 8.5, 240, 5000));
  assert.ok(fast.months < base.months);
  assert.ok(fast.totalInterest < base.totalInterest);
});

test("yearly groups months into years", () => {
  const years = EMI.yearly(EMI.schedule(300000, 7, 36, 0));
  assert.equal(years.length, 3);
  assert.equal(years[2].balance, 0);
});

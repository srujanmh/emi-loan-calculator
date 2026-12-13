# EMI Loan Calculator

A fast, offline loan calculator that shows your monthly EMI, total interest and a year-by-year amortization schedule, plus how much an extra monthly payment saves.

## Features

- Monthly EMI from loan amount, interest rate and tenure, using the standard reducing-balance formula
- Total interest, total payment and a principal vs. interest bar
- Extra monthly prepayment: see the interest saved and how much sooner the loan closes
- Year-by-year schedule of principal, interest and remaining balance
- Amounts in Indian Rupees, formatted the Indian way (lakhs and crores)
- Works offline with no dependencies or build step

## How to run

Open `index.html` in any modern browser. That's all.

Run the tests (Node 18 or newer):

```bash
node --test
```

## Tech used

- HTML, CSS and vanilla JavaScript
- `Intl.NumberFormat` for currency formatting
- Node's built-in test runner for the loan math in `emi.js`

## Formula

```
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
```

where `P` is the principal, `r` the monthly interest rate and `n` the number of months.

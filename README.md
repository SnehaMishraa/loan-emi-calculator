# Loan EMI Calculator

A responsive React web component-style page that estimates a loan's monthly EMI, total interest, and total repayment.

## Features
- Inputs for loan amount, annual interest rate, and tenure in years
- Live EMI calculation using the standard reducing-balance EMI formula
- Validation for empty, non-numeric, negative, and out-of-range values
- Handles a 0% interest rate separately
- Indian Rupee formatting and responsive layout
- Accessible labels, validation messages, and live result announcements

## Tech stack
- React
- Vite
- CSS

## Run locally
1. Install [Node.js](https://nodejs.org/).
2. Download or clone this repository.
3. In the project folder, run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL shown by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## EMI formula

For a principal `P`, monthly interest rate `r` (annual rate divided by 12 and 100), and number of monthly payments `n`:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

When the interest rate is 0%, `EMI = P / n`.

## Assumptions
- Tenure is entered in whole years (1–30).
- Interest rate is an annual percentage (0–100%).
- Fees, insurance, taxes, and lender-specific rounding are not included.

  ##
  -link -> https://loan-emi-calculator-io3x.vercel.app/

import React, { useMemo, useState } from 'react';
const formatINR = (value) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);

function calculateEMI(principal, annualRate, years) {
  const months = years * 12;
  const monthlyRate = annualRate / 12 / 100;

  if (monthlyRate === 0) return principal / months;

  const factor = Math.pow(1 + monthlyRate, months);
  return (principal * monthlyRate * factor) / (factor - 1);
}

export default function App() {
  const [amount, setAmount] = useState('1000000');
  const [rate, setRate] = useState('8.5');
  const [tenure, setTenure] = useState('5');

  const errors = useMemo(() => {
    const result = {};
    const p = Number(amount);
    const r = Number(rate);
    const y = Number(tenure);

    if (amount.trim() === '' || !Number.isFinite(p) || p <= 0) {
      result.amount = 'Enter a loan amount greater than 0.';
    } else if (p > 1000000000) {
      result.amount = 'Loan amount must be ₹1,00,00,00,000 or less.';
    }

    if (rate.trim() === '' || !Number.isFinite(r) || r < 0 || r > 100) {
      result.rate = 'Enter an annual interest rate between 0% and 100%.';
    }

    if (tenure.trim() === '' || !Number.isInteger(y) || y < 1 || y > 30) {
      result.tenure = 'Enter a whole number of years from 1 to 30.';
    }

    return result;
  }, [amount, rate, tenure]);

  const results = useMemo(() => {
    if (Object.keys(errors).length) return null;

    const principal = Number(amount);
    const months = Number(tenure) * 12;
    const emi = calculateEMI(principal, Number(rate), Number(tenure));
    const totalPayment = emi * months;

    return {
      emi,
      totalInterest: totalPayment - principal,
      totalPayment,
    };
  }, [amount, rate, tenure, errors]);

  return (
    <main className="page-shell">
      <section className="calculator-card" aria-labelledby="page-title">
        <div className="intro">
          <span className="eyebrow">PLAN WITH CONFIDENCE</span>
          <h1 id="page-title">Loan EMI Calculator</h1>
          <p>Estimate your monthly payment and understand the total cost of your loan.</p>
        </div>

        <div className="calculator-grid">
          <form className="input-panel" onSubmit={(event) => event.preventDefault()} noValidate>
            <div className="field">
              <label htmlFor="amount">Loan amount</label>
              <div className="input-wrap">
                <span aria-hidden="true">₹</span>
                <input
                  id="amount"
                  type="number"
                  min="1"
                  max="1000000000"
                  step="1000"
                  inputMode="numeric"
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                  aria-invalid={Boolean(errors.amount)}
                  aria-describedby={errors.amount ? 'amount-error' : 'amount-help'}
                />
              </div>
              {errors.amount
                ? <small className="error" id="amount-error">{errors.amount}</small>
                : <small className="hint" id="amount-help">Enter an amount in Indian rupees.</small>}
            </div>

            <div className="field">
              <label htmlFor="rate">Interest rate (per year)</label>
              <div className="input-wrap">
                <input
                  id="rate"
                  type="number"
                  min="0"
                  max="100"
                  step="0.01"
                  inputMode="decimal"
                  value={rate}
                  onChange={(event) => setRate(event.target.value)}
                  aria-invalid={Boolean(errors.rate)}
                  aria-describedby={errors.rate ? 'rate-error' : undefined}
                />
                <span aria-hidden="true">%</span>
              </div>
              {errors.rate && <small className="error" id="rate-error">{errors.rate}</small>}
            </div>

            <div className="field">
              <label htmlFor="tenure">Loan tenure</label>
              <div className="input-wrap">
                <input
                  id="tenure"
                  type="number"
                  min="1"
                  max="30"
                  step="1"
                  inputMode="numeric"
                  value={tenure}
                  onChange={(event) => setTenure(event.target.value)}
                  aria-invalid={Boolean(errors.tenure)}
                  aria-describedby={errors.tenure ? 'tenure-error' : undefined}
                />
                <span>Years</span>
              </div>
              {errors.tenure && <small className="error" id="tenure-error">{errors.tenure}</small>}
            </div>
          </form>

          <section className="result-panel" aria-live="polite" aria-label="EMI calculation results">
            <div className="result-label">Your monthly EMI</div>
            {results ? (
              <>
                <div className="emi-value">{formatINR(results.emi)}</div>
                <div className="result-divider" />
                <div className="result-row">
                  <span>Total interest</span>
                  <strong>{formatINR(results.totalInterest)}</strong>
                </div>
                <div className="result-row">
                  <span>Total payment</span>
                  <strong>{formatINR(results.totalPayment)}</strong>
                </div>
                <div className="result-row">
                  <span>Number of payments</span>
                  <strong>{Number(tenure) * 12} months</strong>
                </div>
              </>
            ) : (
              <div className="invalid-state">
                <span className="invalid-icon" aria-hidden="true">!</span>
                <strong>Check your inputs</strong>
                <p>Enter valid loan details to see your EMI estimate.</p>
              </div>
            )}
          </section>
        </div>

        <p className="disclaimer">
          Estimate only. Actual EMI may vary based on lender terms, fees, and rounding.
        </p>
      </section>
      <footer>Simple calculations. Clearer decisions.</footer>
    </main>
  );
}
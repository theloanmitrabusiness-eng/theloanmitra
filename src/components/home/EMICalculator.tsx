
"use client";

import { useState } from "react";
import {
  Calculator,
  IndianRupee,
  Percent,
  CalendarDays,
  RotateCcw,
} from "lucide-react";

const MIN_LOAN_AMOUNT = 10000;
const MAX_LOAN_AMOUNT = 100000000;
const MIN_INTEREST_RATE = 0;
const MAX_INTEREST_RATE = 30;
const MIN_TENURE = 1;
const MAX_TENURE = 30;

export default function EMICalculator() {
  const [loanAmount, setLoanAmount] = useState(1000000);
  const [interestRate, setInterestRate] = useState(10);
  const [tenure, setTenure] = useState(5);

  const monthlyRate = interestRate / 12 / 100;
  const totalMonths = tenure * 12;

  const emi =
    monthlyRate === 0
      ? loanAmount / totalMonths
      : (loanAmount *
        monthlyRate *
        Math.pow(1 + monthlyRate, totalMonths)) /
      (Math.pow(1 + monthlyRate, totalMonths) - 1);

  const totalPayment = emi * totalMonths;
  const totalInterest = totalPayment - loanAmount;

  const principalPercentage =
    totalPayment > 0 ? (loanAmount / totalPayment) * 100 : 0;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const resetCalculator = () => {
    setLoanAmount(1000000);
    setInterestRate(10);
    setTenure(5);
  };

  return (
    <section
      id="emi-calculator"
      aria-labelledby="emi-calculator-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-orange/20 bg-brand-orange/10 px-4 py-2 text-sm font-semibold text-brand-orange">
            <Calculator size={16} />
            Smart Financial Planning
          </span>

          <h2
            id="emi-calculator-heading"
            className="mt-5 text-3xl font-bold tracking-tight text-brand-primary sm:text-4xl lg:text-5xl"
          >
            Calculate Your
            <span className="text-brand-orange"> Loan EMI</span>
          </h2>

          <p className="mt-5 text-base leading-7 text-brand-muted sm:text-lg">
            Use our free EMI calculator to estimate your monthly loan
            instalments in India. Adjust the loan amount, annual
            interest rate and repayment tenure to calculate your
            estimated EMI, total interest and total repayment amount.
          </p>
        </div>

        {/* Calculator */}
        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl border border-brand-border bg-white shadow-xl lg:grid-cols-2">

          {/* Input Section */}
          <div className="p-6 sm:p-9 lg:p-10">

            <div className="mb-8 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-brand-primary">
                  Loan Details
                </h3>
                <p className="mt-1 text-sm text-brand-muted">
                  Enter your loan information
                </p>
              </div>

              <button
                type="button"
                onClick={resetCalculator}
                aria-label="Reset EMI calculator"
                className="inline-flex items-center gap-2 rounded-lg border border-brand-border px-3 py-2 text-sm font-semibold text-brand-primary transition hover:border-brand-orange hover:text-brand-orange"
              >
                <RotateCcw size={15} />
                Reset
              </button>
            </div>

            {/* Loan Amount */}
            <div className="mb-8">
              <div className="mb-3 flex items-center justify-between gap-3">
                <label
                  htmlFor="loanAmount"
                  className="text-sm font-semibold text-brand-primary"
                >
                  Loan Amount
                </label>

                <div className="flex items-center rounded-lg border border-brand-border bg-brand-surface px-3">
                  <IndianRupee size={15} className="text-brand-muted" />
                  <input
                    id="loanAmount"
                    type="number"
                    min={MIN_LOAN_AMOUNT}
                    max={MAX_LOAN_AMOUNT}
                    step="10000"
                    value={loanAmount}
                    onChange={(e) => {
                      const value = e.target.value;
                      setLoanAmount(value === "" ? ("" as unknown as number) : Number(value));
                    }}
                    onBlur={() => {
                      setLoanAmount((current) =>
                        Math.min(
                          MAX_LOAN_AMOUNT,
                          Math.max(MIN_LOAN_AMOUNT, Number(current) || MIN_LOAN_AMOUNT)
                        )
                      );
                    }}
                    className="w-32 bg-transparent py-2 text-right text-sm font-bold text-brand-primary outline-none"
                  />
                </div>
              </div>

              <input
                type="range"
                aria-label="Adjust loan amount"
                min={MIN_LOAN_AMOUNT}
                max={MAX_LOAN_AMOUNT}
                step="10000"
                value={loanAmount}
                onChange={(e) => setLoanAmount(Number(e.target.value))}
                className="h-2 w-full cursor-pointer accent-[#F58220]"
              />

              <div className="mt-2 flex justify-between text-xs text-brand-muted">
                <span>₹10,000</span>
                <span>₹10 Crore</span>
              </div>
            </div>

            {/* Interest Rate */}
            <div className="mb-8">
              <div className="mb-3 flex items-center justify-between gap-3">
                <label
                  htmlFor="interestRate"
                  className="text-sm font-semibold text-brand-primary"
                >
                  Interest Rate (Per Year)
                </label>

                <div className="flex items-center rounded-lg border border-brand-border bg-brand-surface px-3">
                  <input
                    id="interestRate"
                    type="number"
                    min={MIN_INTEREST_RATE}
                    max={MAX_INTEREST_RATE}
                    step="0.1"
                    value={interestRate}
                    onChange={(e) => {
                      const value = e.target.value;
                      setInterestRate(value === "" ? ("" as unknown as number) : Number(value));
                    }}
                    onBlur={() => {
                      setInterestRate((current) =>
                        Math.min(MAX_INTEREST_RATE, Math.max(MIN_INTEREST_RATE, Number(current) || 0))
                      );
                    }}
                    className="w-16 bg-transparent py-2 text-right text-sm font-bold text-brand-primary outline-none"
                  />
                  <Percent size={15} className="ml-1 text-brand-muted" />
                </div>
              </div>

              <input
                type="range"
                aria-label="Adjust annual interest rate"
                min={MIN_INTEREST_RATE}
                max={MAX_INTEREST_RATE}
                step="0.1"
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="h-2 w-full cursor-pointer accent-[#F58220]"
              />

              <div className="mt-2 flex justify-between text-xs text-brand-muted">
                <span>0%</span>
                <span>30%</span>
              </div>
            </div>

            {/* Loan Tenure */}
            <div>
              <div className="mb-3 flex items-center justify-between gap-3">
                <label
                  htmlFor="tenure"
                  className="text-sm font-semibold text-brand-primary"
                >
                  Loan Tenure
                </label>

                <div className="flex items-center rounded-lg border border-brand-border bg-brand-surface px-3">
                  <input
                    id="tenure"
                    type="number"
                    min={MIN_TENURE}
                    max={MAX_TENURE}
                    value={tenure}
                    onChange={(e) => {
                      const value = e.target.value;
                      setTenure(value === "" ? ("" as unknown as number) : Number(value));
                    }}
                    onBlur={() => {
                      setTenure((current) =>
                        Math.min(MAX_TENURE, Math.max(MIN_TENURE, Number(current) || MIN_TENURE))
                      );
                    }}
                    className="w-14 bg-transparent py-2 text-right text-sm font-bold text-brand-primary outline-none"
                  />
                  <span className="ml-2 text-sm text-brand-muted">
                    Years
                  </span>
                </div>
              </div>

              <input
                type="range"
                aria-label="Adjust loan repayment tenure"
                min={MIN_TENURE}
                max={MAX_TENURE}
                step="1"
                value={tenure}
                onChange={(e) => setTenure(Number(e.target.value))}
                className="h-2 w-full cursor-pointer accent-[#F58220]"
              />

              <div className="mt-2 flex justify-between text-xs text-brand-muted">
                <span>1 Year</span>
                <span>30 Years</span>
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="flex flex-col justify-center bg-brand-primary p-6 text-white sm:p-9 lg:p-10">

            <div className="mb-8">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
                <Calculator size={24} className="text-brand-orange" />
              </div>

              <p className="text-sm font-medium text-white/70">
                Your Estimated Monthly EMI
              </p>

              <h3
                aria-live="polite"
                className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl"
              >
                {formatCurrency(emi)}
              </h3>

              <p className="mt-3 text-sm text-white/60">
                For {tenure} years ({totalMonths} monthly instalments)
              </p>
            </div>

            <div className="space-y-5 border-t border-white/15 pt-7">

              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-white/70">
                  Principal Amount
                </span>
                <span className="text-sm font-bold">
                  {formatCurrency(loanAmount)}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-white/70">
                  Total Interest
                </span>
                <span className="text-sm font-bold text-brand-orange">
                  {formatCurrency(totalInterest)}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-white/15 pt-5">
                <span className="text-sm font-semibold">
                  Total Payment
                </span>
                <span className="text-lg font-extrabold">
                  {formatCurrency(totalPayment)}
                </span>
              </div>
            </div>

            {/* Payment Breakdown */}
            <div className="mt-8">
              <div className="mb-3 flex items-center justify-between text-xs text-white/70">
                <span>Principal</span>
                <span>Interest</span>
              </div>

              <div
                className="flex h-3 overflow-hidden rounded-full bg-white/20"
                role="img"
                aria-label={`Payment breakdown: ${principalPercentage.toFixed(1)}% principal and ${(100 - principalPercentage).toFixed(1)}% interest`}
              >
                <div
                  className="bg-brand-orange transition-all duration-300"
                  style={{
                    width: `${principalPercentage}%`,
                  }}
                />
                <div className="flex-1 bg-white/70" />
              </div>
            </div>

            {/* Calculation Disclaimer */}
            <div className="mt-8 rounded-xl border border-white/15 bg-white/5 p-4">
              <div className="flex items-start gap-3">
                <CalendarDays
                  size={19}
                  className="mt-0.5 shrink-0 text-brand-orange"
                />
                <p className="text-xs leading-6 text-white/70">
                  This calculator provides an indicative EMI estimate
                  using the details entered. Actual EMI may vary based
                  on lender interest rates, fees, repayment structure
                  and other applicable charges.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}


"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  IndianRupee,
  Percent,
  CalendarDays,
  RotateCcw,
  Wallet,
  TrendingUp,
  Clock,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

export default function EMICalculatorPage() {
  const [loanAmount, setLoanAmount] = useState(1000000);
  const [interestRate, setInterestRate] = useState(10);
  const [loanTenure, setLoanTenure] = useState(5);
  const [tenureType, setTenureType] = useState<"years" | "months">("years");

  const results = useMemo(() => {
    const principal = Math.max(0, loanAmount);
    const monthlyRate = Math.max(0, interestRate) / 12 / 100;
    const months =
      tenureType === "years" ? loanTenure * 12 : loanTenure;

    if (principal <= 0 || months <= 0) {
      return {
        emi: 0,
        totalInterest: 0,
        totalPayment: 0,
        principal,
        months,
      };
    }

    let emi = 0;

    if (monthlyRate === 0) {
      emi = principal / months;
    } else {
      const factor = Math.pow(1 + monthlyRate, months);
      emi = (principal * monthlyRate * factor) / (factor - 1);
    }

    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    return {
      emi,
      totalInterest,
      totalPayment,
      principal,
      months,
    };
  }, [loanAmount, interestRate, loanTenure, tenureType]);

  const principalPercentage =
    results.totalPayment > 0
      ? (results.principal / results.totalPayment) * 100
      : 0;

  const interestPercentage = 100 - principalPercentage;

  function resetCalculator() {
    setLoanAmount(1000000);
    setInterestRate(10);
    setLoanTenure(5);
    setTenureType("years");
  }

  const faqs = [
    {
      question: "What is EMI?",
      answer:
        "EMI stands for Equated Monthly Instalment. It is the fixed monthly payment a borrower makes towards repaying a loan, subject to the loan's repayment terms.",
    },
    {
      question: "How is EMI calculated?",
      answer:
        "EMI is generally calculated using the loan principal, monthly interest rate and total number of monthly instalments. The calculator uses the standard reducing-balance EMI formula.",
    },
    {
      question: "Does a longer loan tenure reduce EMI?",
      answer:
        "A longer tenure generally reduces the monthly EMI, but it can increase the total interest paid over the life of the loan.",
    },
    {
      question: "Does this calculator show the exact EMI offered by a bank?",
      answer:
        "No. This is an estimate based on the values entered. Actual EMI may differ due to the lender's interest calculation method, fees, charges, repayment schedule and loan terms.",
    },
    {
      question: "Can I calculate EMI for different types of loans?",
      answer:
        "Yes. You can use this calculator for an indicative EMI estimate for personal, business, home, car, education and loan-against-property financing.",
    },
  ];

  return (
    <>
      <Header />
     <main>
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-primary">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/5" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-brand-orange/10" />

        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white">
              <Calculator className="h-4 w-4 text-brand-orange" />
              Free Online Financial Tool
            </div>

            <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Calculate Your{" "}
              <span className="text-brand-orange">Loan EMI</span> Easily
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-blue-100 sm:text-lg">
              Estimate your monthly loan instalment, total interest and
              repayment amount. Adjust the loan amount, interest rate and
              tenure to explore different repayment scenarios.
            </p>

            <a
              href="#calculator"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-brand-orange px-7 py-4 font-semibold text-white transition hover:bg-orange-600"
            >
              Calculate EMI
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section id="calculator" className="scroll-mt-24 bg-brand-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-10 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-brand-orange">
              Online EMI calculator
            </p>
            <h2 className="text-3xl font-bold text-brand-primary sm:text-4xl">
              Plan Your Monthly Repayments
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
              Enter your loan details below to calculate an estimated EMI.
            </p>
          </div>

          <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-2">
            {/* Inputs */}
            <div className="p-6 sm:p-9 lg:p-10">
              <div className="mb-8 flex items-center justify-between gap-3">
                <h3 className="text-xl font-bold text-brand-primary">
                  Loan Details
                </h3>

                <button
                  type="button"
                  onClick={resetCalculator}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-brand-orange"
                >
                  <RotateCcw className="h-4 w-4" />
                  Reset
                </button>
              </div>

              {/* Loan Amount */}
              <div className="mb-9">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <label
                    htmlFor="loanAmount"
                    className="font-semibold text-brand-primary"
                  >
                    Loan Amount
                  </label>
                  <div className="flex items-center rounded-lg border border-slate-200 px-3 py-2">
                    <IndianRupee className="h-4 w-4 text-slate-500" />
                    <input
                      id="loanAmount"
                      type="number"
                      min="10000"
                      max="100000000"
                      step="10000"
                      value={loanAmount}
                      onChange={(e) =>
                        setLoanAmount(
                          Math.min(
                            100000000,
                            Math.max(10000, Number(e.target.value) || 10000)
                          )
                        )
                      }
                      className="w-28 bg-transparent text-right text-sm font-bold text-brand-primary outline-none"
                    />
                  </div>
                </div>

                <input
                  type="range"
                  min="10000"
                  max="10000000"
                  step="10000"
                  value={Math.min(loanAmount, 10000000)}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer accent-orange-500"
                />

                <div className="mt-2 flex justify-between text-xs text-slate-400">
                  <span>₹10,000</span>
                  <span>₹1 Crore</span>
                </div>
              </div>

              {/* Interest Rate */}
              <div className="mb-9">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <label
                    htmlFor="interestRate"
                    className="font-semibold text-brand-primary"
                  >
                    Interest Rate (Per Annum)
                  </label>

                  <div className="flex items-center rounded-lg border border-slate-200 px-3 py-2">
                    <input
                      id="interestRate"
                      type="number"
                      min="0"
                      max="36"
                      step="0.1"
                      value={interestRate}
                      onChange={(e) =>
                        setInterestRate(
                          Math.min(
                            36,
                            Math.max(0, Number(e.target.value) || 0)
                          )
                        )
                      }
                      className="w-16 bg-transparent text-right text-sm font-bold text-brand-primary outline-none"
                    />
                    <Percent className="ml-1 h-4 w-4 text-slate-500" />
                  </div>
                </div>

                <input
                  type="range"
                  min="0"
                  max="36"
                  step="0.1"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer accent-orange-500"
                />

                <div className="mt-2 flex justify-between text-xs text-slate-400">
                  <span>0%</span>
                  <span>36%</span>
                </div>
              </div>

              {/* Tenure */}
              <div className="mb-8">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                  <label
                    htmlFor="loanTenure"
                    className="font-semibold text-brand-primary"
                  >
                    Loan Tenure
                  </label>

                  <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
                    <button
                      type="button"
                      onClick={() => {
                        setTenureType("years");
                        setLoanTenure(5);
                      }}
                      className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                        tenureType === "years"
                          ? "bg-brand-primary text-white"
                          : "text-slate-600"
                      }`}
                    >
                      Years
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setTenureType("months");
                        setLoanTenure(60);
                      }}
                      className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                        tenureType === "months"
                          ? "bg-brand-primary text-white"
                          : "text-slate-600"
                      }`}
                    >
                      Months
                    </button>
                  </div>
                </div>

                <div className="mb-3 flex items-center justify-end rounded-lg border border-slate-200 px-3 py-2">
                  <input
                    id="loanTenure"
                    type="number"
                    min="1"
                    max={tenureType === "years" ? 30 : 360}
                    value={loanTenure}
                    onChange={(e) =>
                      setLoanTenure(
                        Math.min(
                          tenureType === "years" ? 30 : 360,
                          Math.max(1, Number(e.target.value) || 1)
                        )
                      )
                    }
                    className="w-20 bg-transparent text-right text-sm font-bold text-brand-primary outline-none"
                  />
                  <span className="ml-2 text-sm text-slate-500">
                    {tenureType === "years" ? "Years" : "Months"}
                  </span>
                </div>

                <input
                  type="range"
                  min="1"
                  max={tenureType === "years" ? 30 : 360}
                  step="1"
                  value={loanTenure}
                  onChange={(e) => setLoanTenure(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer accent-orange-500"
                />

                <div className="mt-2 flex justify-between text-xs text-slate-400">
                  <span>1 {tenureType === "years" ? "year" : "month"}</span>
                  <span>
                    {tenureType === "years" ? "30 years" : "360 months"}
                  </span>
                </div>
              </div>

              <div className="rounded-xl bg-blue-50 p-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
                  <p className="text-sm leading-6 text-slate-600">
                    Adjust the values to compare different loan repayment
                    scenarios. The result is an estimate, not a loan offer.
                  </p>
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="bg-brand-primary p-6 text-white sm:p-9 lg:p-10">
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-200">
                Your estimated monthly EMI
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <IndianRupee className="h-8 w-8 text-brand-orange" />
                <h3 className="text-4xl font-extrabold sm:text-5xl">
                  {formatCurrency(results.emi)}
                </h3>
              </div>

              <p className="mt-3 text-sm text-blue-200">
                Estimated monthly instalment
              </p>

              <div className="my-9 h-px bg-white/15" />

              <div className="space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
                      <Wallet className="h-5 w-5 text-brand-orange" />
                    </div>
                    <span className="text-sm text-blue-100">
                      Principal Amount
                    </span>
                  </div>
                  <strong className="text-right">
                    {formatCurrency(results.principal)}
                  </strong>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
                      <TrendingUp className="h-5 w-5 text-brand-orange" />
                    </div>
                    <span className="text-sm text-blue-100">
                      Total Interest
                    </span>
                  </div>
                  <strong className="text-right">
                    {formatCurrency(results.totalInterest)}
                  </strong>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
                      <IndianRupee className="h-5 w-5 text-brand-orange" />
                    </div>
                    <span className="text-sm text-blue-100">
                      Total Repayment
                    </span>
                  </div>
                  <strong className="text-right">
                    {formatCurrency(results.totalPayment)}
                  </strong>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
                      <CalendarDays className="h-5 w-5 text-brand-orange" />
                    </div>
                    <span className="text-sm text-blue-100">
                      Total Instalments
                    </span>
                  </div>
                  <strong>{results.months} Months</strong>
                </div>
              </div>

              {/* Breakdown */}
              <div className="mt-10">
                <div className="mb-3 flex items-center justify-between">
                  <h4 className="text-sm font-semibold">Payment Breakdown</h4>
                  <span className="text-xs text-blue-200">
                    Principal vs Interest
                  </span>
                </div>

                <div className="flex h-3 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full bg-brand-orange transition-all"
                    style={{ width: `${principalPercentage}%` }}
                  />
                  <div
                    className="h-full bg-blue-300 transition-all"
                    style={{ width: `${interestPercentage}%` }}
                  />
                </div>

                <div className="mt-4 flex flex-wrap gap-5 text-xs text-blue-100">
                  <span className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-brand-orange" />
                    Principal {principalPercentage.toFixed(1)}%
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-blue-300" />
                    Interest {interestPercentage.toFixed(1)}%
                  </span>
                </div>
              </div>

              <Link
                href="/contact"
                className="mt-9 flex w-full items-center justify-center gap-2 rounded-lg bg-brand-orange px-6 py-4 font-semibold text-white transition hover:bg-orange-600"
              >
                Discuss Your Loan Requirements
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>

          <p className="mx-auto mt-6 max-w-4xl text-center text-xs leading-6 text-slate-500">
            Disclaimer: This calculator provides indicative estimates using
            the standard reducing-balance EMI formula. Actual repayment may
            differ based on the lender's calculation method, interest rate,
            fees, charges, repayment schedule and loan terms. Please confirm
            the final figures with the respective lender.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-brand-orange">
              Plan with clarity
            </p>
            <h2 className="text-3xl font-bold text-brand-primary sm:text-4xl">
              Why Use an EMI Calculator?
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-brand-orange">
                <Wallet className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-brand-primary">
                Plan Your Budget
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Estimate the monthly instalment and understand how it may fit
                into your monthly budget.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-brand-orange">
                <TrendingUp className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-brand-primary">
                Compare Scenarios
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Try different loan amounts, interest rates and tenures to see
                how repayment estimates change.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-brand-orange">
                <Clock className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-brand-primary">
                Understand Loan Costs
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                See the estimated principal, interest and total repayment
                separately.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-brand-surface py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="mb-10 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-brand-orange">
              Common questions
            </p>
            <h2 className="text-3xl font-bold text-brand-primary sm:text-4xl">
              EMI Calculator FAQs
            </h2>
          </div>

          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-6 sm:px-8">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-brand-primary">
                  {faq.question}
                  <ChevronDown className="h-5 w-5 shrink-0 transition group-open:rotate-180" />
                </summary>
                <p className="pt-4 text-sm leading-7 text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/faqs"
              className="inline-flex items-center gap-2 font-bold text-brand-primary hover:text-brand-orange"
            >
              View All FAQs
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="rounded-3xl bg-brand-primary px-7 py-12 text-center sm:px-12">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Looking for Loan Assistance?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100">
              Explore your loan requirements with The Loan Mitra and discuss
              possible options based on your needs.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-brand-orange px-8 py-4 font-semibold text-white transition hover:bg-orange-600"
            >
              Contact The Loan Mitra
              <ArrowRight className="h-5 w-5" />
            </Link>
            <p className="mt-5 text-xs leading-6 text-blue-200">
              The Loan Mitra is a loan assistance facilitator, not a bank or
              lender. Loan approval and final terms are decided by the
              respective financial institution.
            </p>
          </div>
        </div>
      </section>
    </main>
       <Footer />
    </>
   
  );
}

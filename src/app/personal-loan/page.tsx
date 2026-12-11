
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Wallet,
  BriefcaseBusiness,
  UserRound,
  FileText,
  Clock,
  ShieldCheck,
  Headset,
  ChevronRight,
  IndianRupee,
  Building2,
  ClipboardCheck,
} from "lucide-react";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Personal Loan Assistance | The Loan Mitra",
  description:
    "Explore personal loan options with The Loan Mitra. Get guidance on eligibility, documents and the personal loan application process.",
};

const benefits = [
  {
    icon: Wallet,
    title: "Multiple Loan Options",
    description:
      "Explore personal loan options available through relevant lenders, subject to their policies.",
  },
  {
    icon: ClipboardCheck,
    title: "Documentation Guidance",
    description:
      "Understand the commonly required documents before proceeding with an application.",
  },
  {
    icon: Headset,
    title: "Application Assistance",
    description:
      "Get guidance while navigating the application process and lender requirements.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Information",
    description:
      "Understand eligibility conditions, interest rates, charges and repayment terms offered by lenders.",
  },
];

const eligibility = [
  "Applicant should meet the lender's minimum age requirement.",
  "Must have a verifiable source of income.",
  "Should meet the lender's income and employment criteria.",
  "Credit history and repayment capacity may be considered.",
  "Required identity, address and income documents must be provided to the lender.",
];

const documents = [
  {
    title: "Identity Proof",
    description: "PAN card, Aadhaar or another accepted identity document.",
  },
  {
    title: "Address Proof",
    description: "Aadhaar, passport, utility bill or another accepted document.",
  },
  {
    title: "Income Proof",
    description:
      "Salary slips, bank statements, ITR or other lender-accepted income records.",
  },
  {
    title: "Employment Proof",
    description:
      "Employment details or business-related documents, as applicable.",
  },
  {
    title: "Bank Statements",
    description:
      "Recent bank statements as requested by the respective lender.",
  },
  {
    title: "Additional Documents",
    description:
      "Any other documents required by the lender during application assessment.",
  },
];

const steps = [
  {
    number: "01",
    title: "Submit an Enquiry",
    description:
      "Share your basic requirements through our enquiry form.",
  },
  {
    number: "02",
    title: "Discuss Your Needs",
    description:
      "Understand your requirements and the relevant personal loan options.",
  },
  {
    number: "03",
    title: "Explore Available Options",
    description:
      "Review applicable lender criteria, terms and documentation requirements.",
  },
  {
    number: "04",
    title: "Complete the Application",
    description:
      "Proceed with the relevant lender's application process and assessment.",
  },
];

const faqs = [
  {
    question: "What is a personal loan?",
    answer:
      "A personal loan is generally an unsecured loan offered by a lender to eligible applicants. It may be used for permitted personal expenses, subject to the lender's terms and conditions.",
  },
  {
    question: "Who can apply for a personal loan?",
    answer:
      "Salaried and self-employed individuals may be eligible, depending on the lender's age, income, employment, credit history and other eligibility requirements.",
  },
  {
    question: "What documents are required for a personal loan?",
    answer:
      "Common documents include identity proof, address proof, income proof and bank statements. Exact requirements vary by lender and applicant profile.",
  },
  {
    question: "What is the interest rate on a personal loan?",
    answer:
      "Interest rates vary between lenders and depend on factors such as income, credit profile, loan amount, tenure and lender assessment. Please check the lender's current offer before proceeding.",
  },
  {
    question: "How much personal loan can I get?",
    answer:
      "The eligible loan amount depends on your income, existing obligations, repayment capacity, credit profile and the lender's policies. There is no guaranteed loan amount.",
  },
  {
    question: "Does The Loan Mitra approve personal loans?",
    answer:
      "No. The Loan Mitra provides loan assistance and guidance. The respective lender evaluates the application and makes the final approval decision.",
  },
];

export default function PersonalLoanPage() {
  return (
    <>
      <Header />

      <main className="overflow-hidden bg-white">
        {/* Hero Section */}
        <section className="relative bg-[#0B2D5B] px-4 py-20 text-white sm:px-6 lg:py-28">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#F58220]/10 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-white/5 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-orange-300">
                Personal Loan Assistance
              </span>

              <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                Explore Personal Loan Options with Confidence
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-blue-100 sm:text-lg">
                Looking for financial support for your personal needs?
                Explore personal loan options and get guidance on eligibility,
                documentation and the application process with The Loan Mitra.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F58220] px-6 py-3.5 font-semibold text-white transition hover:bg-orange-600"
                >
                  Enquire for Personal Loan
                  <ArrowRight size={18} />
                </Link>

                <Link
                  href="/emi-calculator"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
                >
                  Calculate EMI
                </Link>
              </div>

              <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-blue-100">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-orange-400" />
                  Eligibility Guidance
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-orange-400" />
                  Document Assistance
                </span>
              </div>
            </div>

            {/* Hero Information Card */}
            <div className="rounded-3xl border border-white/10 bg-white/10 p-7 backdrop-blur-sm sm:p-10">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F58220] text-white">
                <Wallet size={32} />
              </div>

              <h2 className="mt-7 text-2xl font-bold">
                Planning Your Next Financial Step?
              </h2>

              <p className="mt-4 leading-8 text-blue-100">
                Understand the important aspects of personal loans before
                choosing an option.
              </p>

              <div className="mt-8 space-y-5">
                {[
                  "Understand personal loan eligibility",
                  "Explore lender-specific options",
                  "Learn about required documents",
                  "Review repayment and EMI considerations",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      size={20}
                      className="mt-0.5 shrink-0 text-orange-400"
                    />
                    <span className="text-sm text-blue-50">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className="px-4 py-20 sm:px-6 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="text-sm font-bold uppercase tracking-widest text-[#F58220]">
                About Personal Loans
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-tight text-[#0B2D5B] sm:text-4xl">
                What Is a Personal Loan?
              </h2>

              <p className="mt-6 leading-8 text-slate-600">
                A personal loan is a type of financing generally offered
                without requiring property or another asset as collateral.
                Eligible individuals may use it for permitted personal
                expenses, depending on the lender's terms.
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                Personal loans are typically repaid through fixed monthly
                instalments over an agreed tenure. The interest rate, loan
                amount, tenure and charges depend on the lender and the
                applicant's financial profile.
              </p>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 font-semibold text-[#F58220] hover:text-[#0B2D5B]"
              >
                Discuss Your Requirements
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="rounded-3xl bg-[#F5F8FC] p-8 sm:p-10">
              <h3 className="text-2xl font-bold text-[#0B2D5B]">
                Common Reasons to Explore a Personal Loan
              </h3>

              <div className="mt-7 space-y-5">
                {[
                  "Medical and healthcare expenses",
                  "Wedding and family expenses",
                  "Travel and planned purchases",
                  "Home renovation and repairs",
                  "Education and skill development",
                  "Other permitted personal requirements",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      size={20}
                      className="mt-0.5 shrink-0 text-[#F58220]"
                    />
                    <span className="text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="bg-[#F5F8FC] px-4 py-20 sm:px-6 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-[#F58220]">
                Why Choose Us
              </span>

              <h2 className="mt-4 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
                Personal Loan Assistance with The Loan Mitra
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                We aim to make the loan exploration and application journey
                easier to understand through clear information and guidance.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;

                return (
                  <div
                    key={benefit.title}
                    className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#F5F8FC] text-[#F58220]">
                      <Icon size={27} />
                    </div>

                    <h3 className="mt-6 text-lg font-bold text-[#0B2D5B]">
                      {benefit.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Eligibility */}
        <section className="px-4 py-20 sm:px-6 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
            <div>
              <span className="text-sm font-bold uppercase tracking-widest text-[#F58220]">
                Eligibility Criteria
              </span>

              <h2 className="mt-4 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
                Who May Be Eligible for a Personal Loan?
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                Personal loan eligibility differs from one lender to another.
                The following are general factors lenders may consider when
                reviewing an application.
              </p>

              <div className="mt-8 space-y-5">
                {eligibility.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      size={20}
                      className="mt-0.5 shrink-0 text-[#F58220]"
                    />
                    <p className="leading-7 text-slate-700">{item}</p>
                  </div>
                ))}
              </div>

              <p className="mt-7 rounded-xl bg-orange-50 p-4 text-sm leading-7 text-orange-900">
                Important: These are general considerations, not guaranteed
                eligibility criteria. The lender determines the actual
                requirements and assesses every application individually.
              </p>
            </div>

            <div className="rounded-3xl bg-[#0B2D5B] p-8 text-white sm:p-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 text-orange-400">
                <UserRound size={28} />
              </div>

              <h3 className="mt-7 text-2xl font-bold">
                Types of Applicants
              </h3>

              <div className="mt-8 space-y-7">
                <div>
                  <div className="flex items-center gap-3">
                    <BriefcaseBusiness className="text-orange-400" size={22} />
                    <h4 className="text-lg font-semibold">
                      Salaried Individuals
                    </h4>
                  </div>
                  <p className="mt-3 pl-9 text-sm leading-7 text-blue-100">
                    Applicants with employment income and supporting salary
                    and bank records.
                  </p>
                </div>

                <div className="border-t border-white/10 pt-7">
                  <div className="flex items-center gap-3">
                    <Building2 className="text-orange-400" size={22} />
                    <h4 className="text-lg font-semibold">
                      Self-Employed Individuals
                    </h4>
                  </div>
                  <p className="mt-3 pl-9 text-sm leading-7 text-blue-100">
                    Business owners, consultants and independent professionals
                    with verifiable income records.
                  </p>
                </div>
              </div>

              <Link
                href="/contact"
                className="mt-9 inline-flex items-center gap-2 rounded-lg bg-[#F58220] px-6 py-3.5 font-semibold text-white transition hover:bg-orange-600"
              >
                Check Your Options
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        {/* Documents */}
        <section className="bg-[#F5F8FC] px-4 py-20 sm:px-6 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-[#F58220]">
                Required Documents
              </span>

              <h2 className="mt-4 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
                Documents Commonly Required
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                Depending on your employment type and lender requirements,
                you may be asked to provide some of the following documents.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {documents.map((document) => (
                <div
                  key={document.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#0B2D5B]">
                    <FileText size={24} />
                  </div>

                  <h3 className="mt-5 font-bold text-[#0B2D5B]">
                    {document.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {document.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-xl border border-orange-200 bg-orange-50 p-5">
              <p className="text-sm leading-7 text-orange-950">
                <strong>Document safety:</strong> Do not send sensitive
                documents such as PAN, Aadhaar or bank statements through
                this website's general enquiry form. Submit documents only
                through the verified and authorised lender channel when
                required.
              </p>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="px-4 py-20 sm:px-6 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-[#F58220]">
                Application Process
              </span>

              <h2 className="mt-4 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
                How to Explore a Personal Loan
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                Follow these general steps to begin your personal loan enquiry.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className="rounded-2xl border border-slate-200 bg-white p-7"
                >
                  <span className="text-3xl font-bold text-[#F58220]">
                    {step.number}
                  </span>

                  <h3 className="mt-5 text-lg font-bold text-[#0B2D5B]">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EMI Section */}
        <section className="bg-[#F5F8FC] px-4 py-16 sm:px-6">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 rounded-2xl bg-white p-8 sm:p-10 md:flex-row md:items-center">
            <div className="flex items-start gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#F58220]">
                <IndianRupee size={28} />
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#0B2D5B]">
                  Want to Estimate Your Monthly EMI?
                </h2>
                <p className="mt-3 max-w-xl leading-7 text-slate-600">
                  Use our EMI calculator to estimate your monthly repayment
                  based on loan amount, interest rate and tenure.
                </p>
              </div>
            </div>

            <Link
              href="/emi-calculator"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#F58220] px-6 py-3.5 font-semibold text-white transition hover:bg-orange-600"
            >
              Calculate EMI
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>

        {/* FAQs */}
        <section className="px-4 py-20 sm:px-6 lg:py-24">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12 text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-[#F58220]">
                Frequently Asked Questions
              </span>

              <h2 className="mt-4 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
                Personal Loan FAQs
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-slate-200 bg-white p-6"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[#0B2D5B]">
                    {faq.question}
                    <ChevronRight
                      size={20}
                      className="shrink-0 text-[#F58220] transition group-open:rotate-90"
                    />
                  </summary>

                  <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-7 text-slate-600">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>

            <p className="mt-7 text-center text-sm text-slate-500">
              Need more information?{" "}
              <Link
                href="/faqs"
                className="font-semibold text-[#F58220] hover:text-[#0B2D5B]"
              >
                Visit all FAQs
              </Link>
            </p>
          </div>
        </section>

        {/* Final CTA */}
        <section className="px-4 pb-20 sm:px-6 lg:pb-24">
          <div className="mx-auto max-w-5xl rounded-3xl bg-[#0B2D5B] px-6 py-14 text-center text-white sm:px-12">
            <span className="text-sm font-bold uppercase tracking-widest text-orange-300">
              Your Financial Growth Partner
            </span>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Looking for Personal Loan Assistance?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100">
              Share your basic requirements with us. We can help you
              understand personal loan options and the next steps.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#F58220] px-7 py-4 font-semibold text-white transition hover:bg-orange-600"
            >
              Submit Your Enquiry
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>

        {/* Disclaimer */}
        <section className="border-t border-slate-200 px-4 py-6 sm:px-6">
          <p className="mx-auto max-w-7xl text-xs leading-6 text-slate-500">
            The Loan Mitra provides loan assistance and guidance and is not
            itself a bank or lender. Personal loan availability, eligibility,
            approval, interest rates, fees and other terms are determined by
            the respective lender. All applications are subject to lender
            assessment and policies. Information on this page is general
            in nature and does not constitute a loan offer or guarantee.
          </p>
        </section>
      </main>

      <Footer />
    </>
  );
}

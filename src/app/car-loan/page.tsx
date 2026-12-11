
import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  ArrowRight,
  CheckCircle2,
  CarFront,
  Car,
  FileText,
  Users,
  ClipboardCheck,
  Headset,
  ShieldCheck,
  IndianRupee,
  Landmark,
  ChevronRight,
  Wallet,
  Clock,
  Gauge,
  KeyRound,
  BriefcaseBusiness,
  Calculator,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Car Loan Assistance | The Loan Mitra",
  description:
    "Explore new and used car loan options with The Loan Mitra. Get guidance on eligibility, documents, EMI and the car loan application process.",
};

const carLoanTypes = [
  {
    icon: CarFront,
    title: "New Car Loan",
    description:
      "Explore financing options for purchasing a brand-new car from an eligible authorised dealership.",
  },
  {
    icon: Car,
    title: "Used Car Loan",
    description:
      "Explore financing options for purchasing an eligible pre-owned car, subject to vehicle and lender conditions.",
  },
  {
    icon: KeyRound,
    title: "Car Loan Balance Transfer",
    description:
      "Understand whether transferring an existing car loan to another lender may be an option for your profile.",
  },
];

const benefits = [
  {
    icon: Users,
    title: "Personalised Guidance",
    description:
      "Discuss your vehicle choice, financial requirements and repayment preferences.",
  },
  {
    icon: Landmark,
    title: "Explore Loan Options",
    description:
      "Understand potentially suitable car loan options through applicable lending partners.",
  },
  {
    icon: ClipboardCheck,
    title: "Documentation Assistance",
    description:
      "Get guidance on commonly required identity, income and vehicle-related documents.",
  },
  {
    icon: Headset,
    title: "Application Support",
    description:
      "Receive assistance with queries and the lender's application process.",
  },
];

const eligibility = [
  "Applicant should meet the lender's minimum and maximum age requirements.",
  "Both salaried and self-employed individuals may be considered.",
  "A regular and verifiable source of income may be required.",
  "Credit history and existing financial obligations may be evaluated.",
  "Employment or business stability may be considered.",
  "The selected vehicle should meet the lender's requirements.",
];

const documents = [
  {
    title: "Identity Proof",
    description:
      "PAN card, passport, voter ID, driving licence or another accepted identity document.",
  },
  {
    title: "Address Proof",
    description:
      "Aadhaar, passport, voter ID, driving licence or another accepted address document.",
  },
  {
    title: "Income Proof",
    description:
      "Recent salary slips, Form 16, income tax returns or business financial records, as applicable.",
  },
  {
    title: "Bank Statements",
    description:
      "Recent bank statements as required by the lending institution.",
  },
  {
    title: "Vehicle Documents",
    description:
      "Vehicle quotation, proforma invoice or sale agreement, depending on whether the car is new or used.",
  },
  {
    title: "Additional Documents",
    description:
      "Photographs, employment proof, business proof or other documents requested by the lender.",
  },
];

const steps = [
  {
    number: "01",
    title: "Submit Your Enquiry",
    description:
      "Share your basic details and tell us whether you are planning to buy a new or used car.",
  },
  {
    number: "02",
    title: "Discuss Your Requirements",
    description:
      "We understand your vehicle budget, income profile and preferred repayment plan.",
  },
  {
    number: "03",
    title: "Explore Suitable Options",
    description:
      "Understand potentially suitable options available through applicable lending partners.",
  },
  {
    number: "04",
    title: "Application Assistance",
    description:
      "Get guidance with documentation and the lender's application process.",
  },
];

const faqs = [
  {
    question: "What is a car loan?",
    answer:
      "A car loan is a financing facility offered by a lending institution to help eligible applicants purchase a vehicle. The borrower repays the loan through agreed instalments, subject to the lender's terms and conditions.",
  },
  {
    question: "Can I explore a loan for a new car?",
    answer:
      "Yes. Eligible applicants may explore financing for a new car, subject to the lender's vehicle, applicant and documentation requirements.",
  },
  {
    question: "Can I get a loan for a second-hand car?",
    answer:
      "Some lenders offer used car loans for eligible pre-owned vehicles. Vehicle age, valuation, condition, ownership and other criteria may be assessed by the lender.",
  },
  {
    question: "Who can apply for a car loan?",
    answer:
      "Salaried and self-employed individuals may be considered, depending on the lender's age, income, credit history and repayment capacity requirements.",
  },
  {
    question: "What documents are required for a car loan?",
    answer:
      "Common documents include identity and address proof, income records, bank statements and vehicle-related documents such as a quotation or invoice. Requirements vary by lender and applicant profile.",
  },
  {
    question: "Is a down payment required?",
    answer:
      "The down payment requirement depends on the vehicle, lender, loan product and applicant's eligibility. The lender determines the amount that may be financed.",
  },
  {
    question: "How is my car loan EMI calculated?",
    answer:
      "Your EMI generally depends on the loan amount, applicable interest rate and repayment tenure. You can use our EMI calculator to estimate your monthly instalment.",
  },
  {
    question: "Does The Loan Mitra provide car loans directly?",
    answer:
      "No. The Loan Mitra provides loan assistance and facilitation. We are not a bank or lending institution. Loan approval, interest rates, loan amount, fees, terms and disbursement are decided by the respective lender.",
  },
];

export default function CarLoanPage() {
  return (
    <>
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-[#0B2D5B]">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#F58220]/20 blur-3xl" />
          <div className="absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-28">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white">
                <CarFront size={16} className="text-[#F58220]" />
                Car Loan Assistance
              </div>

              <h1 className="max-w-2xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                Your Next Car Is Closer Than You
                <span className="text-[#F58220]"> Think</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-blue-100 sm:text-lg">
                Planning to buy a new or pre-owned car? Explore available car
                loan options with guidance on eligibility, documentation and
                the application process.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F58220] px-7 py-4 font-semibold text-white transition hover:bg-orange-600"
                >
                  Enquire for Car Loan
                  <ArrowRight size={18} />
                </Link>

                <Link
                  href="/emi-calculator"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
                >
                  Calculate Your EMI
                  <IndianRupee size={18} />
                </Link>
              </div>

              <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-blue-100">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#F58220]" />
                  New & Used Car Options
                </span>

                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#F58220]" />
                  Application Assistance
                </span>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-3xl border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur-sm sm:p-8">
                <div className="rounded-2xl bg-white p-7 sm:p-9">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-[#F58220]">
                    <CarFront size={36} />
                  </div>

                  <p className="text-sm font-semibold uppercase tracking-wider text-[#F58220]">
                    Your Car Buying Journey
                  </p>

                  <h2 className="mt-3 text-2xl font-bold text-[#0B2D5B] sm:text-3xl">
                    Find guidance for your vehicle financing needs.
                  </h2>

                  <p className="mt-4 leading-7 text-slate-600">
                    Understand available options, prepare your documents and
                    plan your monthly repayments.
                  </p>

                  <div className="mt-7 space-y-4">
                    {[
                      "Explore new and used car loans",
                      "Understand eligibility factors",
                      "Get application guidance",
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-3">
                        <CheckCircle2
                          size={19}
                          className="shrink-0 text-[#F58220]"
                        />
                        <span className="text-sm font-medium text-slate-700">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Link
                    href="/contact"
                    className="mt-8 flex items-center justify-between rounded-lg bg-[#0B2D5B] px-5 py-4 font-semibold text-white transition hover:bg-[#123e78]"
                  >
                    Get Started
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>

              <div className="absolute -bottom-5 -left-4 hidden rounded-xl bg-[#F58220] px-5 py-4 text-white shadow-xl sm:block">
                <p className="text-sm font-medium">The Loan Mitra</p>
                <p className="text-lg font-bold">
                  Your Financial Growth Partner
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className="bg-white py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-[#F58220]">
                Understand Car Loans
              </p>

              <h2 className="mt-3 text-3xl font-bold leading-tight text-[#0B2D5B] sm:text-4xl">
                Make Your Car Buying Journey Easier to Navigate
              </h2>

              <p className="mt-6 leading-8 text-slate-600">
                Buying a car is an important financial decision. A car loan
                can help eligible buyers finance a vehicle and repay the
                borrowed amount through monthly instalments.
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                Whether you are purchasing your first car, upgrading your
                vehicle or exploring a pre-owned car, understanding your
                financing options can help you plan better.
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                The Loan Mitra helps you understand the car loan process,
                explore applicable options and prepare for the application
                journey through relevant lending partners.
              </p>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 font-semibold text-[#F58220] hover:gap-3"
              >
                Discuss Your Car Loan Requirement
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="rounded-3xl bg-[#F5F8FC] p-7 sm:p-10">
              <h3 className="text-xl font-bold text-[#0B2D5B]">
                What Should You Consider?
              </h3>

              <div className="mt-7 space-y-6">
                {[
                  [
                    "Vehicle Budget",
                    "Consider the overall vehicle cost and your available down payment.",
                  ],
                  [
                    "Monthly EMI",
                    "Estimate a repayment amount that fits your monthly budget.",
                  ],
                  [
                    "Loan Tenure",
                    "Understand how the repayment period affects your EMI and total interest.",
                  ],
                  [
                    "Additional Costs",
                    "Account for insurance, registration, maintenance and other ownership expenses.",
                  ],
                ].map(([title, description]) => (
                  <div key={title} className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#F58220] shadow-sm">
                      <CheckCircle2 size={20} />
                    </div>

                    <div>
                      <h4 className="font-semibold text-[#0B2D5B]">
                        {title}
                      </h4>
                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Car Loan Types */}
        <section className="bg-[#F5F8FC] py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-bold uppercase tracking-wider text-[#F58220]">
                Explore Your Options
              </p>

              <h2 className="mt-3 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
                Types of Car Loan Options
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                Explore different vehicle financing requirements and
                understand which options may be relevant to your needs.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {carLoanTypes.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="group rounded-2xl border border-[#E2E8F0] bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-[#F58220] hover:shadow-xl"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-orange-50 text-[#F58220] transition group-hover:bg-[#F58220] group-hover:text-white">
                      <Icon size={28} />
                    </div>

                    <h3 className="mt-6 text-xl font-bold text-[#0B2D5B]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {item.description}
                    </p>

                    <Link
                      href="/contact"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#F58220]"
                    >
                      Enquire Now <ChevronRight size={17} />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-bold uppercase tracking-wider text-[#F58220]">
                Why The Loan Mitra
              </p>

              <h2 className="mt-3 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
                Guidance Throughout Your Car Loan Journey
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                We aim to make the process easier to understand through
                personalised guidance and clear communication.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#E2E8F0] p-7"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B2D5B] text-white">
                      <Icon size={23} />
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-[#0B2D5B]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Eligibility */}
        <section className="bg-[#F5F8FC] py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-[#F58220]">
                Check Your Profile
              </p>

              <h2 className="mt-3 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
                General Car Loan Eligibility
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                Car loan eligibility depends on the applicant's financial
                profile, selected vehicle and lender requirements. Different
                lending institutions may have different criteria.
              </p>

              <div className="mt-8 space-y-4">
                {eligibility.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      size={20}
                      className="mt-1 shrink-0 text-[#F58220]"
                    />
                    <p className="leading-7 text-slate-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-[#0B2D5B] p-8 text-white sm:p-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 text-[#F58220]">
                <ShieldCheck size={29} />
              </div>

              <h3 className="mt-6 text-2xl font-bold">
                What Do Lenders Usually Evaluate?
              </h3>

              <div className="mt-7 space-y-5">
                {[
                  [
                    "Income Profile",
                    "Monthly income, business income and financial stability.",
                  ],
                  [
                    "Credit History",
                    "Repayment history and existing financial obligations.",
                  ],
                  [
                    "Employment or Business",
                    "Work experience or business continuity, where applicable.",
                  ],
                  [
                    "Vehicle Details",
                    "Vehicle model, price, age and eligibility under lender policies.",
                  ],
                ].map(([title, description]) => (
                  <div
                    key={title}
                    className="border-b border-white/15 pb-4 last:border-0"
                  >
                    <h4 className="font-semibold text-white">{title}</h4>
                    <p className="mt-1 text-sm leading-6 text-blue-100">
                      {description}
                    </p>
                  </div>
                ))}
              </div>

              <Link
                href="/contact"
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#F58220] px-6 py-4 font-semibold text-white transition hover:bg-orange-600"
              >
                Discuss Your Eligibility
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        {/* Documents */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-bold uppercase tracking-wider text-[#F58220]">
                Be Prepared
              </p>

              <h2 className="mt-3 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
                Common Documents Required for a Car Loan
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                Keep commonly requested documents ready. The final checklist
                depends on your profile, vehicle and lending institution.
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {documents.map((item) => (
                <div
                  key={item.title}
                  className="flex gap-4 rounded-2xl border border-[#E2E8F0] p-6"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#F58220]">
                    <FileText size={22} />
                  </div>

                  <div>
                    <h3 className="font-bold text-[#0B2D5B]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-7 text-center text-sm leading-6 text-slate-500">
              Please do not send sensitive identity or banking documents
              through the initial enquiry form. Share documents only through
              an appropriate, verified lender channel when requested.
            </p>
          </div>
        </section>

        {/* Process */}
        <section className="bg-[#F5F8FC] py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-bold uppercase tracking-wider text-[#F58220]">
                Simple Process
              </p>

              <h2 className="mt-3 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
                How Our Car Loan Assistance Works
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                A simple process to help you understand your options and
                move forward with your application.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className="rounded-2xl bg-white p-7 shadow-sm"
                >
                  <span className="text-4xl font-extrabold text-[#F58220]/25">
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

        {/* EMI Calculator CTA */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="overflow-hidden rounded-3xl bg-[#0B2D5B] px-7 py-12 sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
              <div className="max-w-2xl">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 text-[#F58220]">
                  <Calculator size={28} />
                </div>

                <h2 className="mt-6 text-3xl font-bold text-white sm:text-4xl">
                  Calculate Your Car Loan EMI
                </h2>

                <p className="mt-4 leading-8 text-blue-100">
                  Estimate your monthly car loan repayment. Adjust the loan
                  amount, interest rate and tenure to understand how your
                  estimated EMI may change.
                </p>
              </div>

              <div className="mt-8 shrink-0 lg:mt-0">
                <Link
                  href="/emi-calculator"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F58220] px-7 py-4 font-semibold text-white transition hover:bg-orange-600"
                >
                  Calculate EMI Now
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>

            <p className="mt-4 text-sm text-slate-500">
              EMI results are indicative estimates. Actual repayment depends
              on the lender's approved amount, interest rate, tenure and
              other terms.
            </p>
          </div>
        </section>

        {/* FAQs */}
        <section className="bg-[#F5F8FC] py-20">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <div className="text-center">
              <p className="text-sm font-bold uppercase tracking-wider text-[#F58220]">
                Frequently Asked Questions
              </p>

              <h2 className="mt-3 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
                Car Loan FAQs
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                Find answers to common questions about car loan assistance.
              </p>
            </div>

            <div className="mt-10 space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-[#E2E8F0] bg-white p-6"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[#0B2D5B]">
                    {faq.question}

                    <ChevronRight
                      size={20}
                      className="shrink-0 text-[#F58220] transition-transform group-open:rotate-90"
                    />
                  </summary>

                  <p className="mt-4 border-t border-[#E2E8F0] pt-4 text-sm leading-7 text-slate-600">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Link
                href="/faqs"
                className="inline-flex items-center gap-2 font-semibold text-[#F58220]"
              >
                View All FAQs
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-[#F58220]">
              <CarFront size={32} />
            </div>

            <h2 className="mt-7 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
              Ready to Explore Your Car Loan Options?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
              Tell us about your vehicle financing requirements. The Loan
              Mitra can help you understand possible options and the next
              steps.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-[#F58220] px-8 py-4 font-semibold text-white transition hover:bg-orange-600"
            >
              Submit Your Enquiry
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>

        {/* Disclaimer */}
        <section className="border-t border-[#E2E8F0] bg-[#F5F8FC] py-8">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <p className="text-xs leading-6 text-slate-500">
              <strong className="text-slate-700">Disclaimer:</strong>{" "}
              The Loan Mitra is a loan assistance and facilitation service,
              not a bank or lending institution. Car loan products,
              eligibility, interest rates, fees, loan amounts, tenure and
              terms are subject to the respective lender's policies and
              assessment. Vehicle eligibility and valuation are determined
              by the lender. Final approval, sanction and disbursement are
              solely at the lender's discretion. This page is for general
              information and does not constitute a loan offer or guarantee
              of approval.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

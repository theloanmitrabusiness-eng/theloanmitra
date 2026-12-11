
import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  ArrowRight,
  CheckCircle2,
  Home,
  Building2,
  KeyRound,
  Hammer,
  FileText,
  Users,
  ClipboardCheck,
  Headset,
  ShieldCheck,
  IndianRupee,
  Clock,
  ChevronRight,
  Landmark,
  Wallet,
  MapPin,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Home Loan Assistance | The Loan Mitra",
  description:
    "Explore home loan options with The Loan Mitra. Get assistance with home purchase, construction, eligibility and the application process.",
};

const homeLoanTypes = [
  {
    icon: Home,
    title: "Home Purchase Loan",
    description:
      "Explore financing options for purchasing a new or resale residential property.",
  },
  {
    icon: Hammer,
    title: "Home Construction Loan",
    description:
      "Explore loan options for constructing a house on a plot you own.",
  },
  {
    icon: Building2,
    title: "Home Extension Loan",
    description:
      "Explore financing for adding rooms, floors or additional space to your existing home.",
  },
  {
    icon: KeyRound,
    title: "Home Renovation Loan",
    description:
      "Explore options for repairing, renovating or improving your existing property.",
  },
];

const benefits = [
  {
    icon: Users,
    title: "Personalised Guidance",
    description:
      "Discuss your property plans, financial requirements and possible loan options.",
  },
  {
    icon: Landmark,
    title: "Explore Loan Options",
    description:
      "Understand available options through applicable lending partners.",
  },
  {
    icon: ClipboardCheck,
    title: "Application Assistance",
    description:
      "Get guidance with the application process and commonly required documents.",
  },
  {
    icon: Headset,
    title: "Support Throughout",
    description:
      "Receive assistance with your queries as you move through the application process.",
  },
];

const eligibility = [
  "Applicant should generally be an Indian resident, subject to lender requirements.",
  "Both salaried and self-employed applicants may be considered.",
  "A regular and verifiable source of income may be required.",
  "Credit history and repayment capacity may be evaluated.",
  "Property documents and legal checks may be required.",
  "Age and employment or business stability requirements vary by lender.",
];

const documents = [
  {
    title: "Identity Proof",
    description: "PAN card, passport, voter ID or other accepted identity proof.",
  },
  {
    title: "Address Proof",
    description: "Aadhaar, passport, utility bill or other accepted address proof.",
  },
  {
    title: "Income Documents",
    description:
      "Salary slips, Form 16, income tax returns or business income records, as applicable.",
  },
  {
    title: "Bank Statements",
    description: "Recent bank statements as required by the lending institution.",
  },
  {
    title: "Property Documents",
    description:
      "Sale agreement, property papers, title documents and other relevant records.",
  },
  {
    title: "Additional Documents",
    description:
      "Photographs, employment or business proof and any other documents requested by the lender.",
  },
];

const steps = [
  {
    number: "01",
    title: "Submit Your Enquiry",
    description:
      "Share your basic details and tell us about your home loan requirement.",
  },
  {
    number: "02",
    title: "Discuss Your Requirements",
    description:
      "Our team will understand your income profile, property plans and financing needs.",
  },
  {
    number: "03",
    title: "Explore Suitable Options",
    description:
      "We help you understand potentially suitable options available through applicable lending partners.",
  },
  {
    number: "04",
    title: "Application Assistance",
    description:
      "Get guidance with documentation and the next steps in the lender's application process.",
  },
];

const faqs = [
  {
    question: "What is a home loan?",
    answer:
      "A home loan is a secured loan offered by a lending institution to help eligible applicants purchase, construct or improve residential property. The property is generally used as security, subject to the lender's terms.",
  },
  {
    question: "Who can apply for a home loan?",
    answer:
      "Salaried individuals and self-employed applicants may be eligible, depending on the lender's age, income, credit history, repayment capacity and property requirements.",
  },
  {
    question: "Can I explore a home loan for a resale property?",
    answer:
      "Yes. Some lenders offer financing for eligible resale properties. Property verification and documentation requirements will depend on the lender.",
  },
  {
    question: "What documents are required for a home loan?",
    answer:
      "Common documents include identity and address proof, income records, bank statements and property-related documents. The exact list varies by applicant profile and lender.",
  },
  {
    question: "How much home loan can I get?",
    answer:
      "The eligible loan amount depends on income, existing financial obligations, credit profile, property valuation and the lender's policies. The final amount is decided by the lender.",
  },
  {
    question: "Does The Loan Mitra provide home loans directly?",
    answer:
      "The Loan Mitra provides loan-related assistance and guidance. We are not a bank or lending institution. Loan approval, interest rates, terms and disbursement are decided by the respective lender.",
  },
];

export default function HomeLoanPage() {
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
                <Home size={16} className="text-[#F58220]" />
                Home Loan Assistance
              </div>

              <h1 className="max-w-2xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                Take a Step Closer to Your
                <span className="text-[#F58220]"> Dream Home</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-blue-100 sm:text-lg">
                Planning to buy, construct or improve your home? Explore
                available home loan options with guidance throughout your
                application journey.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F58220] px-7 py-4 font-semibold text-white transition hover:bg-orange-600"
                >
                  Enquire for Home Loan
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
                  Personalised Guidance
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
                    <Home size={34} />
                  </div>

                  <p className="text-sm font-semibold uppercase tracking-wider text-[#F58220]">
                    Your Home Journey
                  </p>

                  <h2 className="mt-3 text-2xl font-bold text-[#0B2D5B] sm:text-3xl">
                    Find guidance for your home financing needs.
                  </h2>

                  <p className="mt-4 leading-7 text-slate-600">
                    Understand your options, prepare your documents and take
                    informed steps towards your property goals.
                  </p>

                  <div className="mt-7 space-y-4">
                    {[
                      "Understand your requirements",
                      "Explore available loan options",
                      "Get documentation guidance",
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
                <p className="text-sm font-medium">Your Financial Growth</p>
                <p className="text-lg font-bold">Partner</p>
              </div>
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className="bg-white py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-[#F58220]">
                Home Loan Assistance
              </p>
              <h2 className="mt-3 text-3xl font-bold leading-tight text-[#0B2D5B] sm:text-4xl">
                Make Your Home Ownership Plans Easier to Navigate
              </h2>
              <p className="mt-6 leading-8 text-slate-600">
                A home is an important financial decision. Whether you are
                purchasing your first home, buying a resale property or
                planning construction, understanding your financing options
                can help you make a more informed decision.
              </p>
              <p className="mt-4 leading-8 text-slate-600">
                The Loan Mitra helps you understand the home loan process,
                explore applicable options and prepare for the application
                process through relevant lending partners.
              </p>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 font-semibold text-[#F58220] hover:gap-3"
              >
                Discuss Your Home Loan Requirement
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="rounded-3xl bg-[#F5F8FC] p-7 sm:p-10">
              <h3 className="text-xl font-bold text-[#0B2D5B]">
                What Can You Explore?
              </h3>
              <div className="mt-7 space-y-5">
                {[
                  ["Property Purchase", "Financing for eligible residential properties."],
                  ["Construction", "Options for building a home on your plot."],
                  ["Renovation", "Financing for eligible home improvements."],
                  ["Extension", "Options for expanding your existing home."],
                ].map(([title, description]) => (
                  <div key={title} className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#F58220] shadow-sm">
                      <CheckCircle2 size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#0B2D5B]">{title}</h4>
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

        {/* Types of Home Loans */}
        <section className="bg-[#F5F8FC] py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-bold uppercase tracking-wider text-[#F58220]">
                Explore Your Options
              </p>
              <h2 className="mt-3 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
                Types of Home Loan Requirements
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                Different property goals may require different financing
                solutions. Explore the common categories below.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {homeLoanTypes.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group rounded-2xl border border-[#E2E8F0] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#F58220] hover:shadow-xl"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-orange-50 text-[#F58220] transition group-hover:bg-[#F58220] group-hover:text-white">
                      <Icon size={27} />
                    </div>
                    <h3 className="mt-6 text-lg font-bold text-[#0B2D5B]">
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
                Guidance at Every Step of Your Home Loan Journey
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                We aim to make the process easier to understand with
                requirement-based assistance and clear communication.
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
                General Home Loan Eligibility
              </h2>
              <p className="mt-5 leading-8 text-slate-600">
                Home loan eligibility depends on several factors. Lending
                institutions assess each application according to their own
                policies and criteria.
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
                Not Sure About Your Eligibility?
              </h3>
              <p className="mt-4 leading-8 text-blue-100">
                Share your basic requirements with us. We can help you
                understand the general factors lenders may consider and
                discuss possible next steps.
              </p>

              <div className="mt-8 space-y-4 border-t border-white/15 pt-6">
                <div className="flex items-center gap-3">
                  <CheckCircle2 size={19} className="text-[#F58220]" />
                  <span className="text-sm text-blue-100">
                    Salaried applicants
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 size={19} className="text-[#F58220]" />
                  <span className="text-sm text-blue-100">
                    Self-employed applicants
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 size={19} className="text-[#F58220]" />
                  <span className="text-sm text-blue-100">
                    First-time home buyers
                  </span>
                </div>
              </div>

              <Link
                href="/contact"
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#F58220] px-6 py-4 font-semibold text-white transition hover:bg-orange-600"
              >
                Check Your Requirements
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
                Common Documents Required for a Home Loan
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                Keep the commonly requested documents ready. The final
                requirements depend on the applicant profile and lender.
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
                    <h3 className="font-bold text-[#0B2D5B]">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-7 text-center text-sm leading-6 text-slate-500">
              Please do not send sensitive identity, banking or property
              documents through the initial enquiry form. Share documents
              only through an appropriate, verified lender channel when
              requested.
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
                How Our Home Loan Assistance Works
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                A clear process to help you understand your options and move
                forward with your application.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, index) => (
                <div key={step.number} className="relative rounded-2xl bg-white p-7 shadow-sm">
                  <span className="text-4xl font-extrabold text-[#F58220]/25">
                    {step.number}
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-[#0B2D5B]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {step.description}
                  </p>
                  {index !== steps.length - 1 && (
                    <ArrowRight
                      size={20}
                      className="absolute -right-4 top-1/2 z-10 hidden -translate-y-1/2 text-[#F58220] lg:block"
                    />
                  )}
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
                  <IndianRupee size={28} />
                </div>
                <h2 className="mt-6 text-3xl font-bold text-white sm:text-4xl">
                  Plan Your Home Loan EMI
                </h2>
                <p className="mt-4 leading-8 text-blue-100">
                  Estimate your monthly repayment with our EMI calculator.
                  Adjust the loan amount, interest rate and tenure to
                  understand how your estimated EMI may change.
                </p>
              </div>

              <div className="mt-8 shrink-0 lg:mt-0">
                <Link
                  href="/emi-calculator"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F58220] px-7 py-4 font-semibold text-white transition hover:bg-orange-600"
                >
                  Calculate Home Loan EMI
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
            <p className="mt-4 text-sm text-slate-500">
              EMI results are indicative estimates. Actual repayment depends
              on the lender's approved amount, rate, tenure and other terms.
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
                Home Loan FAQs
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                Answers to common questions about home loan assistance.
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
                View All FAQs <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-[#F58220]">
              <Home size={32} />
            </div>
            <h2 className="mt-7 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
              Ready to Explore Your Home Loan Options?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
              Tell us about your home financing requirements. The Loan Mitra
              can help you understand possible options and the next steps.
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
              <strong className="text-slate-700">Disclaimer:</strong> The Loan
              Mitra is a loan assistance and facilitation service, not a bank
              or lending institution. Loan products, eligibility, interest
              rates, fees, loan amounts, tenure and terms are subject to the
              respective lender's policies and assessment. Final approval,
              sanction, disbursement and all lending decisions are solely at
              the lender's discretion. Information on this page is for
              general guidance and does not constitute a loan offer or
              guarantee of approval.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}


import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  ArrowRight,
  CheckCircle2,
  Building2,
  Home,
  BriefcaseBusiness,
  Wallet,
  TrendingUp,
  FileText,
  Users,
  ClipboardCheck,
  Headset,
  ShieldCheck,
  IndianRupee,
  Landmark,
  Store,
  ChevronRight,
  AlertTriangle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Loan Against Property Assistance | The Loan Mitra",
  description:
    "Explore Loan Against Property options with The Loan Mitra. Get guidance on eligibility, property documents and the application process.",
};

const loanUses = [
  {
    icon: BriefcaseBusiness,
    title: "Business Expansion",
    description:
      "Explore funding options for expanding your business, operations or infrastructure.",
  },
  {
    icon: Wallet,
    title: "Working Capital",
    description:
      "Explore financing for eligible business cash-flow and working capital requirements.",
  },
  {
    icon: TrendingUp,
    title: "Business Investment",
    description:
      "Understand possible funding options for business investments and growth plans.",
  },
  {
    icon: Home,
    title: "Personal Financial Needs",
    description:
      "Depending on lender policies, funds may be considered for eligible personal financial requirements.",
  },
  {
    icon: Store,
    title: "Business Property Needs",
    description:
      "Explore options for eligible business-related expenses and property requirements.",
  },
  {
    icon: Building2,
    title: "Other Financial Commitments",
    description:
      "Discuss your requirements and understand the permitted end-use conditions of the lender.",
  },
];

const propertyTypes = [
  {
    icon: Home,
    title: "Residential Property",
    description:
      "Explore options using an eligible house, flat or other residential property as security.",
  },
  {
    icon: Building2,
    title: "Commercial Property",
    description:
      "Discuss financing options against eligible commercial property, subject to lender assessment.",
  },
  {
    icon: Store,
    title: "Business Premises",
    description:
      "Explore applicable options using eligible shops, offices or other business premises.",
  },
];

const benefits = [
  {
    icon: Users,
    title: "Personalised Guidance",
    description:
      "We understand your financial requirements and property profile before discussing possible options.",
  },
  {
    icon: Landmark,
    title: "Explore Lending Options",
    description:
      "Understand potentially suitable options available through applicable lending partners.",
  },
  {
    icon: ClipboardCheck,
    title: "Documentation Assistance",
    description:
      "Get guidance on commonly required financial, identity and property-related documents.",
  },
  {
    icon: Headset,
    title: "Application Support",
    description:
      "Receive assistance with queries and the application process.",
  },
];

const eligibility = [
  "Applicant should meet the lender's age and residency requirements.",
  "Both salaried and self-employed applicants may be considered.",
  "A regular and verifiable source of income may be required.",
  "Credit history and existing financial obligations may be evaluated.",
  "The property should meet the lender's ownership and legal requirements.",
  "Property valuation and repayment capacity will be assessed by the lender.",
];

const documents = [
  {
    title: "Identity Proof",
    description:
      "PAN card, passport, voter ID, driving licence or other accepted identity documents.",
  },
  {
    title: "Address Proof",
    description:
      "Aadhaar, passport, driving licence, utility bills or other accepted address proof.",
  },
  {
    title: "Income Documents",
    description:
      "Salary slips, Form 16, income tax returns or other income-related records.",
  },
  {
    title: "Bank Statements",
    description:
      "Recent personal or business bank statements as required by the lender.",
  },
  {
    title: "Property Documents",
    description:
      "Title deeds, sale deed, ownership records, approved plans and other property papers.",
  },
  {
    title: "Business Documents",
    description:
      "Business registration, GST records, financial statements or other applicable records.",
  },
];

const steps = [
  {
    number: "01",
    title: "Submit Your Enquiry",
    description:
      "Tell us about your financial requirement and the property you may wish to offer as security.",
  },
  {
    number: "02",
    title: "Discuss Your Profile",
    description:
      "We understand your income profile, existing obligations and property details at a basic level.",
  },
  {
    number: "03",
    title: "Explore Possible Options",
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
    question: "What is a Loan Against Property?",
    answer:
      "A Loan Against Property (LAP) is a secured loan in which an eligible property is offered as security to a lender. The lender evaluates the property, applicant's income, credit profile and repayment capacity before making a lending decision.",
  },
  {
    question: "Which properties can be used for a Loan Against Property?",
    answer:
      "Depending on the lender's policies, eligible residential and commercial properties may be considered. Property type, ownership, location, legal status and valuation are subject to lender assessment.",
  },
  {
    question: "Who can apply for a Loan Against Property?",
    answer:
      "Salaried individuals, self-employed individuals and eligible business entities may be considered, depending on the lender's eligibility criteria and documentation requirements.",
  },
  {
    question: "What can I use the loan amount for?",
    answer:
      "Permitted end uses vary by lender and loan product. Business requirements, personal financial needs and other eligible purposes may be considered, subject to the lender's terms and applicable restrictions.",
  },
  {
    question: "Can I continue using my property after taking a LAP?",
    answer:
      "In many arrangements, the borrower can continue occupying or using the property. However, the property is offered as security and remains subject to the mortgage and loan agreement. You must meet the repayment obligations.",
  },
  {
    question: "How much loan can I get against my property?",
    answer:
      "The eligible amount depends on the property's valuation, location, legal status, applicant's income, repayment capacity and the lender's policies. No specific amount can be guaranteed before assessment.",
  },
  {
    question: "Does The Loan Mitra provide loans directly?",
    answer:
      "No. The Loan Mitra provides loan assistance and facilitation. We are not a bank or lending institution. Loan approval, amount, interest rate, fees, terms and disbursement are decided by the respective lender.",
  },
];

export default function LoanAgainstPropertyPage() {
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
                <Building2 size={16} className="text-[#F58220]" />
                Loan Against Property Assistance
              </div>

              <h1 className="max-w-2xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                Explore Funding Options Using Your
                <span className="text-[#F58220]"> Property</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-blue-100 sm:text-lg">
                Own a residential or commercial property? Explore Loan
                Against Property options with guidance on eligibility,
                documentation and the application journey.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F58220] px-7 py-4 font-semibold text-white transition hover:bg-orange-600"
                >
                  Enquire Now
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
                  Documentation Support
                </span>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-3xl border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur-sm sm:p-8">
                <div className="rounded-2xl bg-white p-7 sm:p-9">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-[#F58220]">
                    <Building2 size={34} />
                  </div>

                  <p className="text-sm font-semibold uppercase tracking-wider text-[#F58220]">
                    Property-backed Financing
                  </p>

                  <h2 className="mt-3 text-2xl font-bold text-[#0B2D5B] sm:text-3xl">
                    Understand your property financing options.
                  </h2>

                  <p className="mt-4 leading-7 text-slate-600">
                    Explore the process, understand the documentation and
                    learn about the factors lenders may consider.
                  </p>

                  <div className="mt-7 space-y-4">
                    {[
                      "Residential and commercial property",
                      "Understand eligibility factors",
                      "Application and document guidance",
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
                <p className="text-lg font-bold">Your Financial Growth Partner</p>
              </div>
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className="bg-white py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-[#F58220]">
                Understand LAP
              </p>

              <h2 className="mt-3 text-3xl font-bold leading-tight text-[#0B2D5B] sm:text-4xl">
                What Is a Loan Against Property?
              </h2>

              <p className="mt-6 leading-8 text-slate-600">
                A Loan Against Property, commonly known as LAP, is a secured
                loan where an eligible residential or commercial property is
                offered as collateral to a lending institution.
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                Unlike a home purchase loan, a LAP generally allows eligible
                property owners to explore financing against an existing
                property. The lender evaluates the property, applicant's
                financial profile and intended use of funds.
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                The Loan Mitra helps you understand the process and explore
                applicable options through relevant lending partners.
              </p>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 font-semibold text-[#F58220] hover:gap-3"
              >
                Discuss Your Requirement
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="rounded-3xl bg-[#F5F8FC] p-7 sm:p-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white text-[#F58220] shadow-sm">
                <ShieldCheck size={28} />
              </div>

              <h3 className="mt-6 text-xl font-bold text-[#0B2D5B]">
                Important to Understand
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                A Loan Against Property is a secured borrowing arrangement.
                Your property is offered as security for the loan. Failure
                to repay as agreed may result in enforcement of the lender's
                security rights, including possible possession and sale of
                the property under applicable law.
              </p>

              <div className="mt-6 flex items-start gap-3 rounded-xl border border-orange-200 bg-orange-50 p-4">
                <AlertTriangle
                  size={21}
                  className="mt-0.5 shrink-0 text-[#F58220]"
                />
                <p className="text-sm leading-6 text-slate-700">
                  Consider your repayment capacity carefully before
                  offering property as security.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Property Types */}
        <section className="bg-[#F5F8FC] py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-bold uppercase tracking-wider text-[#F58220]">
                Eligible Property Categories
              </p>

              <h2 className="mt-3 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
                Types of Property You Can Explore
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                Property acceptance depends on the lender's policies,
                valuation, location, ownership and legal verification.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {propertyTypes.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#E2E8F0] bg-white p-8 transition hover:-translate-y-1 hover:border-[#F58220] hover:shadow-xl"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-orange-50 text-[#F58220]">
                      <Icon size={27} />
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

        {/* Uses */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-bold uppercase tracking-wider text-[#F58220]">
                Possible Loan Purposes
              </p>

              <h2 className="mt-3 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
                What Can a Loan Against Property Be Used For?
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                Depending on the loan product and lender's end-use policy,
                financing may be considered for different requirements.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {loanUses.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#E2E8F0] p-7 transition hover:border-[#F58220] hover:shadow-lg"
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

        {/* Why Choose Us */}
        <section className="bg-[#F5F8FC] py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-bold uppercase tracking-wider text-[#F58220]">
                Why The Loan Mitra
              </p>

              <h2 className="mt-3 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
                Guidance for Your Property Financing Journey
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                We help you understand the process and navigate the
                application journey with clear communication.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#E2E8F0] bg-white p-7"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-[#F58220]">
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
        <section className="bg-white py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-[#F58220]">
                Check Your Profile
              </p>

              <h2 className="mt-3 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
                General Loan Against Property Eligibility
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                Lenders assess both the applicant's financial profile and
                the property being offered as security. Eligibility
                requirements differ between lending institutions.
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
                  ["Applicant Profile", "Income, age, employment and credit history."],
                  ["Repayment Capacity", "Existing loans, financial commitments and income."],
                  ["Property Details", "Ownership, location, legal status and valuation."],
                  ["Loan Requirement", "Requested amount and permitted end use."],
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
        <section className="bg-[#F5F8FC] py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-bold uppercase tracking-wider text-[#F58220]">
                Documentation
              </p>

              <h2 className="mt-3 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
                Common Documents Required for LAP
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                Prepare the commonly requested documents. The final
                checklist depends on the applicant, property and lender.
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {documents.map((item) => (
                <div
                  key={item.title}
                  className="flex gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-6"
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
              Please do not send sensitive identity, banking or property
              documents through the initial enquiry form. Share documents
              only through an appropriate, verified lender channel when
              requested.
            </p>
          </div>
        </section>

        {/* Process */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-bold uppercase tracking-wider text-[#F58220]">
                Simple Process
              </p>

              <h2 className="mt-3 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
                How Our LAP Assistance Works
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                Understand your requirements and explore possible next
                steps through a simple enquiry process.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className="rounded-2xl border border-[#E2E8F0] bg-[#F5F8FC] p-7"
                >
                  <span className="text-4xl font-extrabold text-[#F58220]/30">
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
        <section className="bg-[#F5F8FC] py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="overflow-hidden rounded-3xl bg-[#0B2D5B] px-7 py-12 sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
              <div className="max-w-2xl">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 text-[#F58220]">
                  <IndianRupee size={28} />
                </div>

                <h2 className="mt-6 text-3xl font-bold text-white sm:text-4xl">
                  Estimate Your Monthly EMI
                </h2>

                <p className="mt-4 leading-8 text-blue-100">
                  Use our EMI calculator to estimate monthly repayments
                  based on your proposed loan amount, interest rate and
                  repayment tenure.
                </p>
              </div>

              <div className="mt-8 shrink-0 lg:mt-0">
                <Link
                  href="/emi-calculator"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F58220] px-7 py-4 font-semibold text-white transition hover:bg-orange-600"
                >
                  Calculate Your EMI
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>

            <p className="mt-4 text-sm text-slate-500">
              EMI results are indicative estimates. Actual repayment
              depends on the lender's approved amount, interest rate,
              tenure and other terms.
            </p>
          </div>
        </section>

        {/* FAQs */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <div className="text-center">
              <p className="text-sm font-bold uppercase tracking-wider text-[#F58220]">
                Frequently Asked Questions
              </p>

              <h2 className="mt-3 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
                Loan Against Property FAQs
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                Find answers to common questions about property-backed
                financing.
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
        <section className="bg-[#F5F8FC] py-20">
          <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#F58220] shadow-sm">
              <Building2 size={32} />
            </div>

            <h2 className="mt-7 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
              Explore Your Loan Against Property Options
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
              Have an eligible property and a financial requirement?
              Contact The Loan Mitra to discuss your requirements and
              understand the possible next steps.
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
        <section className="border-t border-[#E2E8F0] bg-white py-8">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <p className="text-xs leading-6 text-slate-500">
              <strong className="text-slate-700">Disclaimer:</strong>{" "}
              The Loan Mitra is a loan assistance and facilitation service,
              not a bank or lending institution. A Loan Against Property
              is a secured borrowing arrangement. The property offered as
              security may be subject to enforcement if the borrower
              defaults, in accordance with the loan agreement and
              applicable law. Eligibility, property valuation, loan
              amount, interest rates, fees, tenure and other terms are
              subject to the respective lender's assessment and policies.
              Final approval and disbursement are solely at the lender's
              discretion. This page is for general information and does
              not constitute a loan offer or guarantee of approval.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

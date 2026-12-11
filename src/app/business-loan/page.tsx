
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  Store,
  Factory,
  ShoppingCart,
  TrendingUp,
  CheckCircle2,
  FileText,
  Users,
  ClipboardCheck,
  Headset,
  ShieldCheck,
  IndianRupee,
  ChevronRight,
  Landmark,
} from "lucide-react";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Business Loan Assistance | The Loan Mitra",
  description:
    "Explore business loan options with The Loan Mitra. Get guidance on business loan eligibility, documentation and application assistance.",
};

const businessNeeds = [
  {
    icon: TrendingUp,
    title: "Business Expansion",
    description:
      "Explore financing options for expanding operations, opening new branches or growing your business.",
  },
  {
    icon: ShoppingCart,
    title: "Working Capital",
    description:
      "Understand financing options for managing day-to-day business expenses and operational requirements.",
  },
  {
    icon: Building2,
    title: "Equipment and Machinery",
    description:
      "Explore funding options for purchasing machinery, equipment and other business assets.",
  },
  {
    icon: Store,
    title: "Shop and Office Setup",
    description:
      "Explore financing for setting up or improving your shop, office or commercial operations.",
  },
  {
    icon: Factory,
    title: "Manufacturing Requirements",
    description:
      "Understand financing options for eligible manufacturing and production-related business needs.",
  },
  {
    icon: Users,
    title: "Business Operations",
    description:
      "Explore financing for other eligible business expenses and operational requirements.",
  },
];

const applicantTypes = [
  {
    title: "Small Business Owners",
    description:
      "Shop owners, retailers and local business operators looking to explore financing options.",
  },
  {
    title: "Self-Employed Professionals",
    description:
      "Consultants, freelancers and independent professionals with verifiable business income.",
  },
  {
    title: "Traders and Wholesalers",
    description:
      "Trading and distribution businesses looking for working capital or business expansion.",
  },
  {
    title: "Manufacturers",
    description:
      "Eligible manufacturing businesses exploring financing for machinery and operations.",
  },
  {
    title: "Startups and Entrepreneurs",
    description:
      "New business owners exploring available financing options subject to lender requirements.",
  },
  {
    title: "Established Businesses",
    description:
      "Existing enterprises looking to explore financing for growth and business requirements.",
  },
];

const eligibility = [
  "The applicant should meet the lender's minimum age requirement.",
  "The business should meet the lender's business vintage requirements, where applicable.",
  "The applicant should have verifiable business or professional income.",
  "Business turnover and financial performance may be considered.",
  "Credit history and existing repayment obligations may be evaluated.",
  "The applicant must provide the documents required by the lender.",
];

const documents = [
  {
    title: "Identity Proof",
    description:
      "PAN card, Aadhaar or another identity document accepted by the lender.",
  },
  {
    title: "Address Proof",
    description:
      "Accepted residential or business address proof, as applicable.",
  },
  {
    title: "Business Proof",
    description:
      "Business registration, GST registration, shop establishment certificate or other accepted proof.",
  },
  {
    title: "Bank Statements",
    description:
      "Recent personal or business bank statements as requested by the lender.",
  },
  {
    title: "Income and Financial Records",
    description:
      "ITR, financial statements, balance sheets or other applicable income records.",
  },
  {
    title: "Additional Documents",
    description:
      "Business ownership, GST returns, project details or other documents depending on the loan type.",
  },
];

const benefits = [
  {
    icon: BriefcaseBusiness,
    title: "Business-Focused Guidance",
    description:
      "Discuss your business requirements and understand relevant financing categories.",
  },
  {
    icon: FileText,
    title: "Documentation Assistance",
    description:
      "Understand common business and financial documents requested by lenders.",
  },
  {
    icon: Headset,
    title: "Application Support",
    description:
      "Get guidance while navigating the application process with the relevant lender.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Information",
    description:
      "Understand lender-specific eligibility conditions, charges and repayment terms.",
  },
];

const steps = [
  {
    number: "01",
    title: "Submit Your Enquiry",
    description:
      "Share your business type, financing requirement and basic details.",
  },
  {
    number: "02",
    title: "Discuss Business Needs",
    description:
      "Understand your business requirements and the relevant loan category.",
  },
  {
    number: "03",
    title: "Explore Loan Options",
    description:
      "Review available lender options, eligibility and documentation requirements.",
  },
  {
    number: "04",
    title: "Application Assistance",
    description:
      "Get guidance through the application and lender assessment process.",
  },
];

const faqs = [
  {
    question: "What is a business loan?",
    answer:
      "A business loan is financing offered by a lender to eligible businesses or business owners for permitted business purposes such as working capital, expansion, equipment or operational requirements.",
  },
  {
    question: "Who can apply for a business loan?",
    answer:
      "Depending on lender policies, proprietors, partnership firms, companies, self-employed professionals and other eligible business entities may apply.",
  },
  {
    question: "Can a new business apply for a business loan?",
    answer:
      "Some lenders may consider applications from newer businesses, while others require a minimum business vintage or operating history. Requirements vary by lender and loan product.",
  },
  {
    question: "What documents are required for a business loan?",
    answer:
      "Common documents may include identity proof, address proof, business registration, bank statements, income tax returns and financial statements. The exact list depends on the lender.",
  },
  {
    question: "How much business loan can I get?",
    answer:
      "The eligible amount depends on factors such as business turnover, financial performance, repayment capacity, credit profile, loan purpose and lender policies. No loan amount is guaranteed.",
  },
  {
    question: "Does The Loan Mitra directly provide business loans?",
    answer:
      "The Loan Mitra provides loan assistance and guidance. The respective lender evaluates applications and makes the final lending decision.",
  },
];

export default function BusinessLoanPage() {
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
                Business Loan Assistance
              </span>

              <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                Explore Business Loan Options to Grow Your Business
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-blue-100 sm:text-lg">
                Planning to expand your business, manage working capital
                or invest in equipment? Explore business financing options
                and get guidance on eligibility, documentation and the
                application process.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F58220] px-6 py-3.5 font-semibold text-white transition hover:bg-orange-600"
                >
                  Enquire for Business Loan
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
                  Business Loan Guidance
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-orange-400" />
                  Documentation Assistance
                </span>
              </div>
            </div>

            {/* Hero Information Card */}
            <div className="rounded-3xl border border-white/10 bg-white/10 p-7 backdrop-blur-sm sm:p-10">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F58220] text-white">
                <BriefcaseBusiness size={32} />
              </div>

              <h2 className="mt-7 text-2xl font-bold">
                Supporting Your Business Goals
              </h2>

              <p className="mt-4 leading-8 text-blue-100">
                Understand financing options for different business
                requirements before choosing an appropriate option.
              </p>

              <div className="mt-8 space-y-5">
                {[
                  "Business expansion requirements",
                  "Working capital requirements",
                  "Equipment and machinery financing",
                  "Business eligibility and documentation",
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
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="text-sm font-bold uppercase tracking-widest text-[#F58220]">
                About Business Loans
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-tight text-[#0B2D5B] sm:text-4xl">
                What Is a Business Loan?
              </h2>

              <p className="mt-6 leading-8 text-slate-600">
                A business loan is a financing facility offered by a bank
                or financial institution to eligible businesses and
                entrepreneurs for permitted business-related purposes.
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                Depending on the product, business loans may be secured
                or unsecured. Loan amount, interest rate, repayment tenure,
                security requirements and charges vary between lenders.
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                The Loan Mitra helps business owners understand relevant
                financing options and navigate the application process.
              </p>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 font-semibold text-[#F58220] hover:text-[#0B2D5B]"
              >
                Discuss Your Business Requirements
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="rounded-3xl bg-[#F5F8FC] p-8 sm:p-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#0B2D5B] text-white">
                <Landmark size={28} />
              </div>

              <h3 className="mt-6 text-2xl font-bold text-[#0B2D5B]">
                Common Business Financing Needs
              </h3>

              <div className="mt-7 space-y-5">
                {businessNeeds.slice(0, 4).map((need) => {
                  const Icon = need.icon;

                  return (
                    <div key={need.title} className="flex items-start gap-3">
                      <Icon
                        size={21}
                        className="mt-0.5 shrink-0 text-[#F58220]"
                      />
                      <div>
                        <h4 className="font-semibold text-[#0B2D5B]">
                          {need.title}
                        </h4>
                        <p className="mt-1 text-sm leading-6 text-slate-600">
                          {need.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Business Loan Purposes */}
        <section className="bg-[#F5F8FC] px-4 py-20 sm:px-6 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-[#F58220]">
                Financing Requirements
              </span>

              <h2 className="mt-4 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
                What Can a Business Loan Be Used For?
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                Explore financing categories for different business
                requirements, subject to the lender's permitted loan purposes.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {businessNeeds.map((need) => {
                const Icon = need.icon;

                return (
                  <div
                    key={need.title}
                    className="rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#F5F8FC] text-[#F58220]">
                      <Icon size={28} />
                    </div>

                    <h3 className="mt-6 text-xl font-bold text-[#0B2D5B]">
                      {need.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {need.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Who Can Apply */}
        <section className="px-4 py-20 sm:px-6 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-[#F58220]">
                Business Applicants
              </span>

              <h2 className="mt-4 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
                Who Can Explore Business Loans?
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                Different types of businesses and professionals may explore
                business financing options depending on lender eligibility.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {applicantTypes.map((applicant) => (
                <div
                  key={applicant.title}
                  className="rounded-2xl border border-slate-200 p-7 transition hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#0B2D5B]">
                    <BriefcaseBusiness size={24} />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-[#0B2D5B]">
                    {applicant.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {applicant.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="bg-[#0B2D5B] px-4 py-20 text-white sm:px-6 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-orange-300">
                Why The Loan Mitra
              </span>

              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                Business Loan Assistance with a Customer-First Approach
              </h2>

              <p className="mt-5 leading-8 text-blue-100">
                We aim to simplify the process of understanding business
                financing options through information, guidance and
                application assistance.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;

                return (
                  <div
                    key={benefit.title}
                    className="rounded-2xl border border-white/10 bg-white/5 p-7"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 text-orange-400">
                      <Icon size={27} />
                    </div>

                    <h3 className="mt-6 text-lg font-bold">
                      {benefit.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-blue-100">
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
                Business Loan Eligibility
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                Lenders evaluate several factors before considering a
                business loan application. Common considerations include:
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

              <p className="mt-7 rounded-xl bg-orange-50 p-4 text-sm leading-7 text-orange-950">
                These are general eligibility considerations, not guaranteed
                criteria. Actual eligibility depends on the specific loan
                product and lender assessment.
              </p>
            </div>

            <div className="rounded-3xl bg-[#F5F8FC] p-8 sm:p-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#0B2D5B] text-white">
                <TrendingUp size={28} />
              </div>

              <h3 className="mt-6 text-2xl font-bold text-[#0B2D5B]">
                What Lenders May Evaluate
              </h3>

              <div className="mt-7 space-y-6">
                {[
                  {
                    title: "Business Vintage",
                    description:
                      "How long the business has been operating.",
                  },
                  {
                    title: "Business Turnover",
                    description:
                      "Revenue and financial performance of the business.",
                  },
                  {
                    title: "Credit Profile",
                    description:
                      "Credit history and existing financial obligations.",
                  },
                  {
                    title: "Repayment Capacity",
                    description:
                      "Ability to repay the proposed loan as per its terms.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="border-b border-slate-200 pb-5 last:border-0 last:pb-0"
                  >
                    <h4 className="font-bold text-[#0B2D5B]">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Documents */}
        <section className="bg-[#F5F8FC] px-4 py-20 sm:px-6 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-[#F58220]">
                Required Documentation
              </span>

              <h2 className="mt-4 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
                Documents Commonly Required for Business Loans
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                Document requirements may differ depending on the business
                type, loan product and lender.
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
                <strong>Document safety:</strong> Do not upload or send
                PAN, Aadhaar, bank statements or other sensitive documents
                through the general website enquiry form. Share documents
                only through a verified and authorised lender channel
                when required.
              </p>
            </div>
          </div>
        </section>

        {/* Application Process */}
        <section className="px-4 py-20 sm:px-6 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-[#F58220]">
                Application Process
              </span>

              <h2 className="mt-4 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
                How to Explore a Business Loan
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                Start with a basic enquiry and understand the next steps
                for your business financing requirements.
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

        {/* EMI Calculator CTA */}
        <section className="bg-[#F5F8FC] px-4 py-16 sm:px-6">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 rounded-2xl bg-white p-8 sm:p-10 md:flex-row md:items-center">
            <div className="flex items-start gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#F58220]">
                <IndianRupee size={28} />
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#0B2D5B]">
                  Plan Your Business Loan Repayments
                </h2>

                <p className="mt-3 max-w-xl leading-7 text-slate-600">
                  Estimate your monthly EMI using the loan amount, interest
                  rate and repayment tenure.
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
                Business Loan FAQs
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
              Have another question?{" "}
              <Link
                href="/faqs"
                className="font-semibold text-[#F58220] hover:text-[#0B2D5B]"
              >
                Visit our FAQ page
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
              Ready to Explore Business Loan Options?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100">
              Share your business requirements with The Loan Mitra.
              Get guidance on relevant financing options, eligibility
              and application steps.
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
            itself a bank or lender. Business loan availability, eligibility,
            approval, interest rates, fees, security requirements and other
            terms are determined by the respective lender. All applications
            are subject to lender assessment and policies. Information on
            this page is general in nature and does not constitute a loan
            offer or guarantee.
          </p>
        </section>
      </main>

      <Footer />
    </>
  );
}

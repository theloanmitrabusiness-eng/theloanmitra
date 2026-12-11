
import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  BookOpen,
  Globe,
  University,
  Home,
  FileText,
  Users,
  ClipboardCheck,
  Headset,
  ShieldCheck,
  IndianRupee,
  Landmark,
  BriefcaseBusiness,
  Plane,
  ChevronRight,
  Laptop,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Education Loan Assistance | The Loan Mitra",
  description:
    "Explore education loan options with The Loan Mitra. Get guidance on eligibility, documents, higher studies in India and abroad, and the application process.",
};

const studyOptions = [
  {
    icon: University,
    title: "Studies in India",
    description:
      "Explore education financing options for eligible undergraduate, postgraduate and professional courses in India.",
  },
  {
    icon: Globe,
    title: "Studies Abroad",
    description:
      "Understand possible education loan options for eligible courses at recognised institutions overseas.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Professional Courses",
    description:
      "Explore financing for eligible technical, management, medical and other professional programmes.",
  },
  {
    icon: BookOpen,
    title: "Higher Education",
    description:
      "Understand financing possibilities for advanced studies and specialised academic programmes.",
  },
];

const expenses = [
  {
    icon: GraduationCap,
    title: "Tuition Fees",
    description:
      "Eligible course tuition and academic fees charged by the institution.",
  },
  {
    icon: Home,
    title: "Accommodation",
    description:
      "Hostel or other approved accommodation expenses, subject to lender terms.",
  },
  {
    icon: Plane,
    title: "Travel Expenses",
    description:
      "Certain travel-related expenses for overseas education, where permitted.",
  },
  {
    icon: Laptop,
    title: "Study Equipment",
    description:
      "Eligible books, computers, instruments and other required study materials.",
  },
];

const benefits = [
  {
    icon: Users,
    title: "Requirement-Based Guidance",
    description:
      "Discuss your course, institution, study destination and financing requirements.",
  },
  {
    icon: Landmark,
    title: "Explore Loan Options",
    description:
      "Understand potentially suitable options available through applicable lending partners.",
  },
  {
    icon: ClipboardCheck,
    title: "Documentation Assistance",
    description:
      "Get guidance on commonly required academic, financial and identity documents.",
  },
  {
    icon: Headset,
    title: "Application Support",
    description:
      "Receive assistance with queries and the lender's application process.",
  },
];

const eligibility = [
  "The applicant should meet the lender's age and residency requirements.",
  "Admission or an offer from an eligible educational institution may be required.",
  "The selected course and institution must meet the lender's criteria.",
  "A parent or guardian may need to join as a co-applicant, depending on lender policy.",
  "Income, repayment capacity and credit history may be evaluated.",
  "Collateral or a guarantor may be required for certain loan products.",
];

const documents = [
  {
    title: "Identity and Address Proof",
    description:
      "PAN card, Aadhaar, passport or other accepted identity and address documents.",
  },
  {
    title: "Academic Records",
    description:
      "Previous examination marksheets, certificates and other academic records.",
  },
  {
    title: "Admission Documents",
    description:
      "Admission letter, offer letter, course details and institution information.",
  },
  {
    title: "Fee Structure",
    description:
      "Official fee schedule and estimated education-related expenses.",
  },
  {
    title: "Co-applicant Documents",
    description:
      "Identity, address, income proof and bank statements of the co-applicant, if required.",
  },
  {
    title: "Additional Documents",
    description:
      "Passport, visa, entrance test results, scholarship details or other documents, as applicable.",
  },
];

const steps = [
  {
    number: "01",
    title: "Submit Your Enquiry",
    description:
      "Tell us about your course, institution, study destination and approximate funding requirement.",
  },
  {
    number: "02",
    title: "Discuss Your Profile",
    description:
      "We understand your academic background, admission status and financial requirements.",
  },
  {
    number: "03",
    title: "Explore Possible Options",
    description:
      "Understand potentially suitable education loan options through applicable lending partners.",
  },
  {
    number: "04",
    title: "Application Assistance",
    description:
      "Get guidance with the documents and next steps in the lender's application process.",
  },
];

const faqs = [
  {
    question: "What is an education loan?",
    answer:
      "An education loan is financing offered by a lending institution to help eligible students meet approved higher education expenses. The lender decides the eligible expenses, amount, repayment terms and other conditions.",
  },
  {
    question: "Can I explore an education loan for studies abroad?",
    answer:
      "Yes. Some lenders offer education loans for eligible courses and institutions outside India. The institution, country, course, admission status and applicant profile are subject to lender assessment.",
  },
  {
    question: "Who can apply for an education loan?",
    answer:
      "Students meeting the lender's academic and admission requirements may be considered. A parent, guardian or other eligible person may need to join as a co-applicant.",
  },
  {
    question: "What expenses can an education loan cover?",
    answer:
      "Depending on the lender and product, eligible expenses may include tuition fees, accommodation, books, equipment and certain travel expenses. The lender confirms the permitted expenses.",
  },
  {
    question: "Is collateral required for an education loan?",
    answer:
      "Collateral requirements depend on the lender, loan amount, course, institution and applicant profile. Some products may be available without collateral, while others may require security or a guarantor.",
  },
  {
    question: "When does education loan repayment begin?",
    answer:
      "Repayment terms differ by lender and loan product. Some lenders may provide a moratorium period linked to the course duration and an additional period. Interest may still accrue during this period. Check the loan agreement carefully.",
  },
  {
    question: "Does The Loan Mitra provide education loans directly?",
    answer:
      "No. The Loan Mitra provides loan assistance and facilitation. We are not a bank or lending institution. Approval, loan amount, interest rates, fees, repayment terms and disbursement are decided by the respective lender.",
  },
];

export default function EducationLoanPage() {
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
                <GraduationCap size={17} className="text-[#F58220]" />
                Education Loan Assistance
              </div>

              <h1 className="max-w-2xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                Invest in Your Future with
                <span className="text-[#F58220]"> Education Loan Guidance</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-blue-100 sm:text-lg">
                Planning higher studies in India or abroad? Explore education
                loan options with guidance on eligibility, documentation and
                the application process.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F58220] px-7 py-4 font-semibold text-white transition hover:bg-orange-600"
                >
                  Enquire for Education Loan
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
                  Studies in India
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#F58220]" />
                  Studies Abroad
                </span>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-3xl border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur-sm sm:p-8">
                <div className="rounded-2xl bg-white p-7 sm:p-9">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-[#F58220]">
                    <GraduationCap size={36} />
                  </div>

                  <p className="text-sm font-semibold uppercase tracking-wider text-[#F58220]">
                    Your Education Journey
                  </p>

                  <h2 className="mt-3 text-2xl font-bold text-[#0B2D5B] sm:text-3xl">
                    Explore ways to plan your higher education financing.
                  </h2>

                  <p className="mt-4 leading-7 text-slate-600">
                    Understand possible financing options and prepare for
                    the education loan application process.
                  </p>

                  <div className="mt-7 space-y-4">
                    {[
                      "Understand your education requirements",
                      "Explore applicable loan options",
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
                Education Financing
              </p>

              <h2 className="mt-3 text-3xl font-bold leading-tight text-[#0B2D5B] sm:text-4xl">
                Plan Your Higher Education with Better Financial Clarity
              </h2>

              <p className="mt-6 leading-8 text-slate-600">
                Higher education can involve tuition fees, accommodation,
                travel, study materials and other expenses. Understanding
                possible financing options can help students and families
                plan these costs.
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                The Loan Mitra helps students and families understand
                education loan requirements, explore applicable options and
                navigate the application process through relevant lending
                partners.
              </p>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 font-semibold text-[#F58220] hover:gap-3"
              >
                Discuss Your Education Loan Requirement
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="rounded-3xl bg-[#F5F8FC] p-7 sm:p-10">
              <h3 className="text-xl font-bold text-[#0B2D5B]">
                Education Expenses to Consider
              </h3>

              <div className="mt-7 space-y-5">
                {[
                  ["Tuition Fees", "Course and academic fees."],
                  ["Accommodation", "Hostel or approved living expenses."],
                  ["Study Materials", "Books, equipment and required supplies."],
                  ["Travel", "Certain eligible travel costs, where permitted."],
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

        {/* Study Options */}
        <section className="bg-[#F5F8FC] py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-bold uppercase tracking-wider text-[#F58220]">
                Explore Your Options
              </p>

              <h2 className="mt-3 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
                Education Loan Options for Different Study Goals
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                Your course, institution and study destination may influence
                the education loan options available to you.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {studyOptions.map((item) => {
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

        {/* Expenses */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-bold uppercase tracking-wider text-[#F58220]">
                Eligible Expenses
              </p>

              <h2 className="mt-3 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
                What Expenses May an Education Loan Cover?
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                Eligible expenses depend on the education loan product and
                the lending institution's policies.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {expenses.map((item) => {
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
                Guidance Throughout Your Education Loan Journey
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                We help students and families understand the process and
                navigate the application journey.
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
                General Education Loan Eligibility
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                Education loan eligibility depends on the student's
                academic profile, admission details, course, institution
                and financial circumstances.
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
                What May Lenders Evaluate?
              </h3>

              <div className="mt-7 space-y-5">
                {[
                  ["Academic Profile", "Previous qualifications and academic performance."],
                  ["Admission Details", "Course, institution and admission confirmation."],
                  ["Financial Profile", "Co-applicant income, credit history and repayment capacity."],
                  ["Security Requirements", "Collateral or guarantor requirements, where applicable."],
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
                Common Documents Required for an Education Loan
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                Keep commonly requested documents ready. Requirements
                vary by lender, course and study destination.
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
              Please do not send sensitive identity, banking or academic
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
                How Our Education Loan Assistance Works
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                A straightforward process to help you understand your
                requirements and possible next steps.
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
                  Plan Your Education Loan Repayments
                </h2>

                <p className="mt-4 leading-8 text-blue-100">
                  Estimate monthly repayments using our EMI calculator.
                  Remember that education loan repayment schedules may
                  include a moratorium period and lender-specific terms.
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
              tenure, moratorium and other loan terms.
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
                Education Loan FAQs
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                Answers to common questions about education loan assistance.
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
              <GraduationCap size={32} />
            </div>

            <h2 className="mt-7 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
              Ready to Explore Education Loan Options?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
              Tell us about your course, institution and education
              financing requirements. The Loan Mitra can help you
              understand possible options and next steps.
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
              not a bank or lending institution. Education loan eligibility,
              eligible expenses, collateral requirements, interest rates,
              fees, moratorium and repayment terms are subject to the
              respective lender's policies and assessment. Final approval,
              sanction and disbursement are solely at the lender's
              discretion. This page is for general information and does not
              constitute a loan offer or guarantee of approval.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

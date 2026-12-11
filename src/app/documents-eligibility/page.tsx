
import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import {
  ArrowRight,
  CheckCircle2,
  FileText,
  UserRound,
  BriefcaseBusiness,
  Home,
  Building2,
  CarFront,
  GraduationCap,
  ShieldCheck,
  ClipboardList,
  Landmark,
  Wallet,
  Info,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Documents Required for Loans | The Loan Mitra",
  description:
    "Explore commonly required documents for personal, business, home, property, car and education loans with The Loan Mitra.",
};

const commonDocuments = [
  "PAN card",
  "Aadhaar card or another accepted identity and address proof",
  "Recent passport-size photographs, if requested",
  "Bank account statements",
];

const loanDocuments = [
  {
    title: "Personal Loan",
    icon: Wallet,
    description:
      "Documents commonly requested to assess your identity, income and repayment capacity.",
    documents: [
      "PAN card and identity proof",
      "Address proof",
      "Recent salary slips, if salaried",
      "Recent bank statements",
      "Form 16 or income tax returns, if requested",
      "Employment details",
    ],
  },
  {
    title: "Business Loan",
    icon: BriefcaseBusiness,
    description:
      "Documents that may help establish business ownership, operations and financial performance.",
    documents: [
      "PAN card and identity proof of applicant",
      "Business registration or constitution proof",
      "Business address proof",
      "Business bank statements",
      "Income tax returns",
      "Financial statements, if available or requested",
      "GST returns or registration, where applicable",
    ],
  },
  {
    title: "Home Loan",
    icon: Home,
    description:
      "Along with personal and income documents, property-related papers may be required.",
    documents: [
      "PAN card and identity proof",
      "Address proof",
      "Salary slips or business income proof",
      "Bank statements",
      "Income tax returns, if requested",
      "Property agreement or allotment letter",
      "Property title and related legal documents",
    ],
  },
  {
    title: "Loan Against Property",
    icon: Building2,
    description:
      "The lender may ask for financial documents and papers relating to the property offered as security.",
    documents: [
      "PAN card and identity proof",
      "Address proof",
      "Income proof and bank statements",
      "Income tax returns, if requested",
      "Property ownership documents",
      "Previous property chain documents, if applicable",
      "Approved plan and tax receipts, if requested",
    ],
  },
  {
    title: "Car Loan",
    icon: CarFront,
    description:
      "The documents generally relate to your identity, income and the vehicle being purchased.",
    documents: [
      "PAN card and identity proof",
      "Address proof",
      "Salary slips or other income proof",
      "Bank statements",
      "Vehicle quotation or proforma invoice",
      "Employment or business details",
    ],
  },
  {
    title: "Education Loan",
    icon: GraduationCap,
    description:
      "Student, co-applicant and admission-related documents may be needed.",
    documents: [
      "Student's identity and address proof",
      "PAN card, where applicable",
      "Academic mark sheets and certificates",
      "Admission letter or offer letter",
      "Course fee structure",
      "Co-applicant's identity and income proof",
      "Bank statements, if requested",
      "Scholarship or entrance exam details, if applicable",
    ],
  },
];

const additionalDocuments = [
  {
    title: "For Salaried Applicants",
    icon: UserRound,
    items: [
      "Latest salary slips",
      "Employee ID or employment proof, if requested",
      "Form 16 or income tax returns, if applicable",
      "Salary account statements",
    ],
  },
  {
    title: "For Self-Employed Applicants",
    icon: BriefcaseBusiness,
    items: [
      "Business registration proof",
      "Business bank statements",
      "Income tax returns",
      "Profit and loss statement and balance sheet, if requested",
      "GST documents, where applicable",
    ],
  },
];

export default function RequiredDocumentsPage() {
  return (
    <>
      <Header />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-[#0B2D5B] py-20 text-white md:py-28">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#F58220]/20 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-5">
            <div className="max-w-3xl">
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-orange-200">
                <FileText size={16} />
                Loan Documentation Guide
              </span>

              <h1 className="text-4xl font-bold leading-tight md:text-6xl">
                Documents Required for Different Loan Types
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-blue-100 md:text-lg">
                Understand which documents lenders may ask for when you apply
                for a loan. Prepare your paperwork in advance and make your
                application process more organised.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F58220] px-7 py-4 font-semibold text-white transition hover:bg-orange-600"
                >
                  Get Document Guidance
                  <ArrowRight size={18} />
                </Link>

                <Link
                  href="/loan-eligibility"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
                >
                  Check Loan Eligibility
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Common documents */}
        <section className="bg-white py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-5">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <span className="font-semibold uppercase tracking-wider text-[#F58220]">
                Start Here
              </span>
              <h2 className="mt-3 text-3xl font-bold text-[#0B2D5B] md:text-4xl">
                Common Documents You May Need
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                Many loan applications require basic identity, address and
                financial documents. Requirements vary by lender and applicant
                profile.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {commonDocuments.map((document) => (
                <div
                  key={document}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 bg-[#F5F8FC] p-5"
                >
                  <CheckCircle2
                    className="mt-0.5 shrink-0 text-[#F58220]"
                    size={20}
                  />
                  <span className="font-medium text-[#0B2D5B]">
                    {document}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Loan-wise documents */}
        <section className="bg-[#F5F8FC] py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-5">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <span className="font-semibold uppercase tracking-wider text-[#F58220]">
                Loan-wise Checklist
              </span>
              <h2 className="mt-3 text-3xl font-bold text-[#0B2D5B] md:text-4xl">
                Documents Required by Loan Type
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                Select the loan category to understand the common documents
                that may be requested during the application process.
              </p>
            </div>

            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {loanDocuments.map((loan) => {
                const Icon = loan.icon;

                return (
                  <article
                    key={loan.title}
                    className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#0B2D5B]/10 text-[#0B2D5B]">
                      <Icon size={27} />
                    </div>

                    <h3 className="text-xl font-bold text-[#0B2D5B]">
                      {loan.title}
                    </h3>

                    <p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-600">
                      {loan.description}
                    </p>

                    <div className="my-5 h-px bg-slate-200" />

                    <h4 className="mb-4 font-semibold text-[#0B2D5B]">
                      Document Checklist
                    </h4>

                    <ul className="space-y-3">
                      {loan.documents.map((document) => (
                        <li
                          key={document}
                          className="flex items-start gap-2.5 text-sm leading-6 text-slate-600"
                        >
                          <CheckCircle2
                            size={17}
                            className="mt-1 shrink-0 text-[#F58220]"
                          />
                          <span>{document}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href="/contact"
                      className="mt-7 inline-flex items-center gap-2 font-semibold text-[#0B2D5B] transition hover:text-[#F58220]"
                    >
                      Get Assistance
                      <ArrowRight size={17} />
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Employment documents */}
        <section className="bg-white py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-5">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <span className="font-semibold uppercase tracking-wider text-[#F58220]">
                Income Documents
              </span>
              <h2 className="mt-3 text-3xl font-bold text-[#0B2D5B] md:text-4xl">
                Documents Based on Your Work Profile
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                Your income documentation may differ depending on whether you
                are salaried or self-employed.
              </p>
            </div>

            <div className="grid gap-7 md:grid-cols-2">
              {additionalDocuments.map((group) => {
                const Icon = group.icon;

                return (
                  <div
                    key={group.title}
                    className="rounded-2xl border border-slate-200 p-7 md:p-9"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F58220]/10 text-[#F58220]">
                        <Icon size={24} />
                      </div>
                      <h3 className="text-xl font-bold text-[#0B2D5B]">
                        {group.title}
                      </h3>
                    </div>

                    <ul className="mt-7 space-y-4">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-slate-600"
                        >
                          <CheckCircle2
                            size={18}
                            className="mt-1 shrink-0 text-[#F58220]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Document safety */}
        <section className="bg-[#F5F8FC] py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-5">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div>
                <span className="font-semibold uppercase tracking-wider text-[#F58220]">
                  Document Safety
                </span>
                <h2 className="mt-3 text-3xl font-bold leading-tight text-[#0B2D5B] md:text-4xl">
                  Keep Your Financial Documents Safe
                </h2>
                <p className="mt-5 leading-8 text-slate-600">
                  Financial documents contain confidential personal
                  information. Share them only through verified and
                  appropriate channels when required for your application.
                </p>

                <ul className="mt-7 space-y-4">
                  {[
                    "Verify the lender or authorised representative before sharing documents.",
                    "Avoid sending documents to unknown phone numbers or email addresses.",
                    "Do not share OTPs, PINs, passwords or internet banking credentials.",
                    "Check that the information on your application is accurate.",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-slate-700"
                    >
                      <ShieldCheck
                        size={20}
                        className="mt-1 shrink-0 text-[#F58220]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-[#0B2D5B] p-8 text-white md:p-10">
                <ShieldCheck size={42} className="text-[#F58220]" />
                <h3 className="mt-6 text-2xl font-bold">
                  Your Information Matters
                </h3>
                <p className="mt-4 leading-7 text-blue-100">
                  The Loan Mitra provides loan-related assistance. Any
                  document collection or verification must follow the
                  applicable lender's process and privacy requirements.
                </p>
                <Link
                  href="/privacy-policy"
                  className="mt-7 inline-flex items-center gap-2 font-semibold text-[#F58220] hover:text-orange-300"
                >
                  Read Privacy Policy
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="bg-white py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-5">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <span className="font-semibold uppercase tracking-wider text-[#F58220]">
                Simple Process
              </span>
              <h2 className="mt-3 text-3xl font-bold text-[#0B2D5B] md:text-4xl">
                How to Prepare Your Documents
              </h2>
            </div>

            <div className="grid gap-7 md:grid-cols-3">
              {[
                {
                  number: "01",
                  icon: ClipboardList,
                  title: "Choose Your Loan",
                  description:
                    "Identify the loan category and understand the documents generally requested.",
                },
                {
                  number: "02",
                  icon: FileText,
                  title: "Arrange Your Papers",
                  description:
                    "Keep relevant identity, income and loan-specific documents organised.",
                },
                {
                  number: "03",
                  icon: Landmark,
                  title: "Follow Lender Requirements",
                  description:
                    "Submit the documents requested through the lender's approved process.",
                },
              ].map((step) => {
                const Icon = step.icon;

                return (
                  <div
                    key={step.number}
                    className="rounded-2xl border border-slate-200 p-7 text-center"
                  >
                    <span className="text-sm font-bold tracking-widest text-[#F58220]">
                      STEP {step.number}
                    </span>
                    <div className="mx-auto mt-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#0B2D5B]/10 text-[#0B2D5B]">
                      <Icon size={26} />
                    </div>
                    <h3 className="mt-5 text-xl font-bold text-[#0B2D5B]">
                      {step.title}
                    </h3>
                    <p className="mt-3 leading-7 text-slate-600">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Important note */}
        <section className="bg-orange-50 py-8">
          <div className="mx-auto flex max-w-7xl items-start gap-4 px-5">
            <Info className="mt-1 shrink-0 text-[#F58220]" size={22} />
            <p className="text-sm leading-7 text-slate-700">
              <strong>Important:</strong> This is a general document
              checklist, not a guaranteed or exhaustive list. Actual
              requirements vary by lender, loan product, applicant profile
              and property or vehicle details. The lender may request
              additional documents or accept alternatives.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#0B2D5B] py-16 text-white md:py-20">
          <div className="mx-auto max-w-4xl px-5 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/10 text-[#F58220]">
              <FileText size={32} />
            </div>

            <h2 className="mt-6 text-3xl font-bold md:text-4xl">
              Need Help Understanding Your Loan Documents?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100">
              Tell us which loan you are exploring. Our team can help you
              understand the general documentation process and next steps.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#F58220] px-8 py-4 font-semibold text-white transition hover:bg-orange-600"
            >
              Contact The Loan Mitra
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

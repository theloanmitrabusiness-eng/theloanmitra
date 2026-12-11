
import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import {
  ArrowRight,
  AlertTriangle,
  ShieldCheck,
  Landmark,
  FileText,
  Info,
  Scale,
  Mail,
  Handshake,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Disclaimer | The Loan Mitra",
  description:
    "Read The Loan Mitra disclaimer regarding loan assistance, lender decisions, financial information, eligibility and third-party services.",
};

const disclaimerSections = [
  {
    title: "1. General Information",
    paragraphs: [
      "The information published on this website is provided for general informational and educational purposes. While we make reasonable efforts to keep the content useful and up to date, we do not guarantee that all information is complete, accurate or current at all times.",
      "Website content should not be treated as a substitute for official information, professional advice or the terms and conditions issued by a lending institution.",
    ],
  },
  {
    title: "2. Loan Assistance, Not Direct Lending",
    paragraphs: [
      "The Loan Mitra provides loan-related information, enquiry assistance and facilitation support to individuals and businesses exploring financing options.",
      "The Loan Mitra is not itself a bank, NBFC or lending institution. We do not independently sanction loans, create credit facilities or disburse loan amounts.",
      "Any loan-related assistance or facilitation is subject to the availability of relevant products and applicable arrangements with lending institutions.",
    ],
  },
  {
    title: "3. No Guarantee of Loan Approval",
    paragraphs: [
      "Submitting an enquiry through this website does not guarantee loan approval or constitute a final loan application to any bank or NBFC.",
      "Every lender independently evaluates applications according to its internal credit policies, eligibility criteria, verification procedures and applicable regulations.",
      "The Loan Mitra cannot promise or guarantee loan approval, a specific loan amount, a particular interest rate or a fixed disbursement timeline.",
    ],
  },
  {
    title: "4. Interest Rates, Fees and Charges",
    paragraphs: [
      "Interest rates, processing fees, documentation charges, penalties, taxes and other applicable costs are determined by the relevant lending institution and may change from time to time.",
      "Any figures or examples displayed on this website are illustrative unless expressly identified as an official, current offer from a lender.",
      "Applicants should verify the complete cost of borrowing, repayment schedule and applicable charges directly from the lender before accepting a loan.",
    ],
  },
  {
    title: "5. EMI Calculator and Illustrations",
    paragraphs: [
      "The EMI calculator on this website is provided as a general planning tool. Its results are estimates based on the loan amount, interest rate and repayment period entered by the user.",
      "Actual EMI, total interest and repayment amounts may differ due to lender-specific calculations, fees, loan structure, repayment dates, rate changes and other applicable terms.",
      "Calculator results are not a loan offer, sanction or guarantee of the amount payable.",
    ],
  },
  {
    title: "6. Eligibility and Documentation",
    paragraphs: [
      "Eligibility factors and document checklists published on this website are general guidance only. Actual requirements vary by lender, loan product, applicant profile and the nature of the security or asset, where applicable.",
      "A lender may request additional documents, conduct independent verification or apply requirements that differ from the examples provided on this website.",
    ],
  },
  {
    title: "7. Third-Party Lenders and Services",
    paragraphs: [
      "References to banks, NBFCs, financial institutions, products or external services are for general information or facilitation purposes, where applicable.",
      "The relevant third party operates independently and is responsible for its own products, services, eligibility assessments, agreements, decisions, customer support and privacy practices.",
      "Users should verify the identity and authorisation of any person or institution they deal with and review official lender documents before proceeding.",
    ],
  },
  {
    title: "8. No Personal Financial or Legal Advice",
    paragraphs: [
      "Content on this website is not intended to be individualised financial, investment, tax or legal advice.",
      "Users should assess their own financial circumstances, repayment capacity, obligations and risks before taking a loan. Where appropriate, seek independent advice from a qualified professional.",
    ],
  },
  {
    title: "9. Accuracy of User Information",
    paragraphs: [
      "Users are responsible for ensuring that information submitted through our website or enquiry channels is accurate, complete and lawfully shared.",
      "The Loan Mitra is not responsible for delays, rejection or other consequences arising from incorrect, incomplete or misleading information supplied by an applicant.",
    ],
  },
  {
    title: "10. Website Links and External Content",
    paragraphs: [
      "This website may contain links to external websites or third-party resources for convenience or information.",
      "We do not control or guarantee the accuracy, availability, security or content of external websites. Visiting or using those websites is at your own discretion and subject to their applicable terms and policies.",
    ],
  },
  {
    title: "11. Limitation of Responsibility",
    paragraphs: [
      "To the extent permitted by applicable law, The Loan Mitra is not responsible for independent lending decisions, changes to lender products or terms, loan rejection, delays in processing or disbursement, or actions taken by third-party institutions.",
      "Nothing in this disclaimer excludes or limits any liability that cannot legally be excluded or limited under applicable law.",
    ],
  },
  {
    title: "12. Updates to This Disclaimer",
    paragraphs: [
      "We may revise this disclaimer from time to time to reflect changes in our website, services or applicable requirements. The updated version will be published on this page.",
    ],
  },
];

export default function DisclaimerPage() {
  return (
    <>
      <Header />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-[#0B2D5B] py-20 text-white md:py-24">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#F58220]/20 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-5">
            <div className="max-w-3xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-orange-200">
                <ShieldCheck size={17} />
                Important Information
              </div>

              <h1 className="text-4xl font-bold md:text-6xl">
                Disclaimer
              </h1>

              <p className="mt-6 text-lg leading-8 text-blue-100">
                Please read this disclaimer carefully to understand the scope
                and limitations of information and loan assistance provided
                by The Loan Mitra.
              </p>

              <p className="mt-5 text-sm text-blue-200">
                Effective date: 11 December 2026
              </p>
            </div>
          </div>
        </section>

        {/* Main notice */}
        <section className="bg-orange-50 py-8">
          <div className="mx-auto flex max-w-7xl items-start gap-4 px-5">
            <AlertTriangle
              className="mt-1 shrink-0 text-[#F58220]"
              size={25}
            />
            <div>
              <h2 className="font-bold text-[#0B2D5B]">
                Important Loan Disclaimer
              </h2>
              <p className="mt-2 text-sm leading-7 text-slate-700">
                The Loan Mitra is a loan assistance and facilitation service,
                not a bank or lending institution. All loan approvals, credit
                assessments, interest rates, charges, terms and disbursement
                decisions are made by the relevant lender.
              </p>
            </div>
          </div>
        </section>

        {/* Key points */}
        <section className="bg-white py-14 md:py-16">
          <div className="mx-auto max-w-7xl px-5">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <span className="font-semibold uppercase tracking-wider text-[#F58220]">
                At a Glance
              </span>
              <h2 className="mt-3 text-3xl font-bold text-[#0B2D5B] md:text-4xl">
                What You Should Know
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  icon: Handshake,
                  title: "Loan Facilitation",
                  description:
                    "We help users understand loan options and the general application process.",
                },
                {
                  icon: Landmark,
                  title: "Lender Decisions",
                  description:
                    "The relevant bank or NBFC independently decides whether to approve a loan.",
                },
                {
                  icon: FileText,
                  title: "Verify Official Terms",
                  description:
                    "Always check the lender's official documents, charges and repayment conditions.",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200 p-7"
                  >
                    <div className="flex h-13 w-13 items-center justify-center rounded-xl bg-[#0B2D5B]/10 text-[#0B2D5B]">
                      <Icon size={26} />
                    </div>
                    <h3 className="mt-5 text-xl font-bold text-[#0B2D5B]">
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

        {/* Detailed disclaimer */}
        <section className="bg-[#F5F8FC] py-14 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[280px_1fr]">
            <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <Scale className="text-[#F58220]" size={24} />
                <h2 className="font-bold text-[#0B2D5B]">
                  Disclaimer Overview
                </h2>
              </div>

              <p className="mt-4 text-sm leading-7 text-slate-600">
                This page explains the nature of our services, the role of
                lenders and the limitations of information provided on this
                website.
              </p>

              <div className="mt-6 space-y-4 border-t border-slate-200 pt-5">
                <Link
                  href="/privacy-policy"
                  className="block text-sm font-semibold text-[#0B2D5B] hover:text-[#F58220]"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms-and-conditions"
                  className="block text-sm font-semibold text-[#0B2D5B] hover:text-[#F58220]"
                >
                  Terms & Conditions
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B2D5B] hover:text-[#F58220]"
                >
                  Contact Us
                  <ArrowRight size={16} />
                </Link>
              </div>
            </aside>

            <div className="rounded-2xl bg-white p-6 shadow-sm md:p-10">
              <div className="mb-8 flex items-center gap-3 border-b border-slate-200 pb-6">
                <Info className="text-[#F58220]" size={26} />
                <div>
                  <h2 className="text-xl font-bold text-[#0B2D5B]">
                    Detailed Disclaimer
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Please review the following terms.
                  </p>
                </div>
              </div>

              <div className="space-y-9">
                {disclaimerSections.map((section) => (
                  <section key={section.title}>
                    <h3 className="text-lg font-bold text-[#0B2D5B]">
                      {section.title}
                    </h3>

                    {section.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="mt-3 text-sm leading-8 text-slate-600"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </section>
                ))}
              </div>

              <div className="mt-10 rounded-xl bg-[#F5F8FC] p-6">
                <div className="flex items-center gap-3">
                  <Mail className="text-[#F58220]" size={22} />
                  <h3 className="font-bold text-[#0B2D5B]">
                    Contact The Loan Mitra
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  For questions about this disclaimer or our loan assistance
                  services, contact us at:
                </p>
                <a
                  href="mailto:theloanmitra.business@gmail.com"
                  className="mt-3 inline-block break-all text-sm font-semibold text-[#0B2D5B] hover:text-[#F58220]"
                >
                  theloanmitra.business@gmail.com
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-white py-16">
          <div className="mx-auto max-w-4xl px-5 text-center">
            <h2 className="text-2xl font-bold text-[#0B2D5B] md:text-3xl">
              Explore Loan Assistance With Clear Information
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Understand your options, review the lender's official terms and
              make informed decisions about your borrowing requirements.
            </p>
            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#F58220] px-7 py-4 font-semibold text-white transition hover:bg-orange-600"
            >
              Contact Us
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

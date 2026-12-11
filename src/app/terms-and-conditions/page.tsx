
import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import {
  ArrowRight,
  FileText,
  Scale,
  ShieldCheck,
  UserCheck,
  AlertCircle,
  Mail,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Terms & Conditions | The Loan Mitra",
  description:
    "Read the Terms and Conditions governing the use of The Loan Mitra website and its loan assistance services.",
};

const sections = [
  {
    title: "1. Acceptance of Terms",
    paragraphs: [
      "Welcome to The Loan Mitra. By accessing or using our website, submitting an enquiry or communicating with us regarding our services, you agree to these Terms and Conditions.",
      "If you do not agree with these terms, please discontinue using the website and its services.",
    ],
  },
  {
    title: "2. About The Loan Mitra",
    paragraphs: [
      "The Loan Mitra provides loan-related information, enquiry assistance and facilitation support to individuals and businesses exploring available financing options.",
      "The Loan Mitra is not itself a bank, NBFC or lending institution. Unless expressly stated and legally authorised, we do not sanction loans, determine interest rates, disburse loan amounts or make final credit decisions.",
      "Loan products and assistance are subject to availability and any applicable arrangements with relevant lending institutions.",
    ],
  },
  {
    title: "3. Nature of Our Services",
    paragraphs: [
      "Our services may include helping visitors understand loan categories, sharing general information about documentation and application processes, and facilitating communication with relevant lending institutions or their authorised representatives where applicable.",
      "The scope of assistance may vary depending on the loan product, applicant profile and availability of relevant services.",
    ],
  },
  {
    title: "4. No Guarantee of Loan Approval",
    paragraphs: [
      "Submitting an enquiry through our website does not constitute a loan application to a bank or NBFC and does not guarantee loan approval.",
      "All loan applications are independently assessed by the relevant lender. The lender alone determines eligibility, credit limits, interest rates, repayment terms, fees, security requirements, approval and disbursement.",
      "The Loan Mitra cannot guarantee approval, a particular interest rate, a specific loan amount or a fixed processing or disbursement timeline.",
    ],
  },
  {
    title: "5. User Responsibilities",
    paragraphs: [
      "When using our website or services, you agree to:",
    ],
    bullets: [
      "Provide accurate, complete and current information when submitting an enquiry.",
      "Ensure that you are legally entitled to share the information and documents you provide.",
      "Not impersonate another person or provide misleading information.",
      "Use the website only for lawful purposes.",
      "Not attempt to disrupt, damage or gain unauthorised access to the website or its systems.",
      "Review the terms and requirements of a lender before proceeding with any loan application.",
    ],
  },
  {
    title: "6. Loan Applications and Lender Decisions",
    paragraphs: [
      "Any formal loan application, credit assessment or loan agreement is between the applicant and the relevant lending institution.",
      "The lender may request additional documents, conduct verification, obtain credit information where legally permitted, and apply its own policies and procedures.",
      "Applicants should independently review the lender's sanction letter, loan agreement, repayment schedule, interest rate, charges, security conditions and other applicable terms before accepting a loan.",
    ],
  },
  {
    title: "7. Fees and Charges",
    paragraphs: [
      "Any fee or charge applicable to a service must be communicated to the customer before the relevant service is undertaken or the payment is requested.",
      "Lender-related charges, processing fees, interest, penalties, taxes and other costs are determined by the relevant lender and should be verified directly from its official documents.",
      "Customers should request clarification about any amount payable before making a payment. Do not make payments to unknown individuals or unauthorised accounts claiming to represent The Loan Mitra.",
    ],
  },
  {
    title: "8. Information on This Website",
    paragraphs: [
      "We make reasonable efforts to provide useful and up-to-date information. However, website content is intended for general informational purposes and may change without notice.",
      "Loan eligibility, documentation, rates, fees and product availability may vary between lenders and over time. You should confirm current details with the relevant lending institution before making a financial decision.",
    ],
  },
  {
    title: "9. Third-Party Websites and Services",
    paragraphs: [
      "Our website may contain links to external websites or services operated by third parties. These links are provided for convenience or information.",
      "The Loan Mitra does not control external websites and is not responsible for their content, availability, privacy practices, products or services. Your use of those websites is subject to their own terms and policies.",
    ],
  },
  {
    title: "10. Intellectual Property",
    paragraphs: [
      "Unless otherwise stated, the website's text, branding, logos, graphics, design elements and other original content are owned by or used with permission by The Loan Mitra.",
      "You may not reproduce, republish, distribute, modify or commercially exploit website content without prior written permission, except where permitted by applicable law.",
    ],
  },
  {
    title: "11. Website Availability",
    paragraphs: [
      "We aim to keep our website accessible, but uninterrupted availability cannot be guaranteed. Access may occasionally be suspended or restricted for maintenance, updates, security reasons or circumstances beyond our control.",
    ],
  },
  {
    title: "12. Limitation of Liability",
    paragraphs: [
      "To the extent permitted by applicable law, The Loan Mitra shall not be responsible for decisions made independently by a lending institution, including loan rejection, changes in loan terms, interest rates, processing timelines or disbursement decisions.",
      "We are also not responsible for losses arising from inaccurate information provided by users, third-party website content, service interruptions or events beyond our reasonable control.",
      "Nothing in these terms excludes or limits liability where such exclusion or limitation is prohibited by applicable law.",
    ],
  },
  {
    title: "13. Indemnity",
    paragraphs: [
      "To the extent permitted by applicable law, you agree to be responsible for claims or losses arising directly from your unlawful use of the website, deliberate misrepresentation or violation of these Terms and Conditions.",
    ],
  },
  {
    title: "14. Privacy",
    paragraphs: [
      "Your use of our website and the handling of information you provide are also governed by our Privacy Policy. Please read it to understand how enquiry information may be collected, used and shared.",
    ],
  },
  {
    title: "15. Changes to These Terms",
    paragraphs: [
      "We may revise these Terms and Conditions from time to time to reflect changes in our services, website operations or applicable legal requirements.",
      "Updated terms will be published on this page. Your continued use of the website after changes are published indicates your acceptance of the revised terms, to the extent permitted by law.",
    ],
  },
  {
    title: "16. Governing Law and Jurisdiction",
    paragraphs: [
      "These Terms and Conditions shall be governed by the laws applicable in India. Any dispute relating to these terms shall be subject to the jurisdiction of the competent courts in India, subject to applicable law.",
    ],
  },
  {
    title: "17. Contact Information",
    paragraphs: [
      "If you have questions or concerns regarding these Terms and Conditions, you may contact The Loan Mitra using the details below.",
    ],
  },
];

export default function TermsAndConditionsPage() {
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
                <Scale size={17} />
                Website Terms
              </div>

              <h1 className="text-4xl font-bold md:text-6xl">
                Terms & Conditions
              </h1>

              <p className="mt-6 text-lg leading-8 text-blue-100">
                Please read these terms carefully before using The Loan Mitra
                website or requesting loan-related assistance.
              </p>

              <p className="mt-5 text-sm text-blue-200">
                Effective date: 11 December 2026
              </p>
            </div>
          </div>
        </section>

        {/* Important notice */}
        <section className="bg-orange-50 py-7">
          <div className="mx-auto flex max-w-7xl items-start gap-4 px-5">
            <AlertCircle
              className="mt-1 shrink-0 text-[#F58220]"
              size={23}
            />
            <p className="text-sm leading-7 text-slate-700">
              <strong>Please note:</strong> The Loan Mitra provides loan
              assistance and facilitation support. Final loan approval,
              interest rates, charges and disbursement decisions are made
              independently by the relevant lending institution.
            </p>
          </div>
        </section>

        {/* Terms content */}
        <section className="bg-[#F5F8FC] py-14 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[280px_1fr]">
            <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <FileText className="text-[#F58220]" size={24} />
                <h2 className="font-bold text-[#0B2D5B]">
                  Terms Overview
                </h2>
              </div>

              <p className="mt-4 text-sm leading-7 text-slate-600">
                These terms explain the responsibilities of website visitors
                and the scope and limitations of our loan assistance services.
              </p>

              <div className="mt-6 space-y-4 border-t border-slate-200 pt-5">
                <Link
                  href="/privacy-policy"
                  className="block text-sm font-semibold text-[#0B2D5B] hover:text-[#F58220]"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/disclaimer"
                  className="block text-sm font-semibold text-[#0B2D5B] hover:text-[#F58220]"
                >
                  Disclaimer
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
                <ShieldCheck className="text-[#F58220]" size={26} />
                <div>
                  <h2 className="text-xl font-bold text-[#0B2D5B]">
                    Terms of Website Use
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Rules and conditions applicable to your use of our website.
                  </p>
                </div>
              </div>

              <div className="space-y-9">
                {sections.map((section) => (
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

                    {section.bullets && (
                      <ul className="mt-4 space-y-3">
                        {section.bullets.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm leading-7 text-slate-600"
                          >
                            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#F58220]" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.title === "14. Privacy" && (
                      <Link
                        href="/privacy-policy"
                        className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#0B2D5B] hover:text-[#F58220]"
                      >
                        Read Privacy Policy
                        <ArrowRight size={16} />
                      </Link>
                    )}

                    {section.title === "17. Contact Information" && (
                      <div className="mt-5 rounded-xl bg-[#F5F8FC] p-5">
                        <div className="flex items-center gap-3">
                          <Mail className="text-[#F58220]" size={20} />
                          <a
                            href="mailto:theloanmitra.business@gmail.com"
                            className="break-all text-sm font-semibold text-[#0B2D5B] hover:text-[#F58220]"
                          >
                            theloanmitra.business@gmail.com
                          </a>
                        </div>
                        <p className="mt-3 text-sm text-slate-600">
                          You can also reach us through our contact page.
                        </p>
                        <Link
                          href="/contact"
                          className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#0B2D5B] hover:text-[#F58220]"
                        >
                          Visit Contact Page
                          <ArrowRight size={16} />
                        </Link>
                      </div>
                    )}
                  </section>
                ))}
              </div>

              <div className="mt-10 rounded-xl border border-slate-200 p-5">
                <div className="flex items-center gap-3">
                  <UserCheck className="text-[#F58220]" size={22} />
                  <h3 className="font-bold text-[#0B2D5B]">
                    Thank You for Visiting The Loan Mitra
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  We appreciate your interest in our loan assistance services.
                  Please contact us if you need clarification about these terms.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-white py-14">
          <div className="mx-auto max-w-4xl px-5 text-center">
            <h2 className="text-2xl font-bold text-[#0B2D5B] md:text-3xl">
              Have Questions About Our Services?
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Contact our team for general information about loan assistance
              and the enquiry process.
            </p>
            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#F58220] px-7 py-4 font-semibold text-white transition hover:bg-orange-600"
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

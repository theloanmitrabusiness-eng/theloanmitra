
import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  ArrowRight,
  ChevronDown,
  MessageCircle,
  Wallet,
  UserCheck,
  FileText,
  Percent,
  ShieldCheck,
  BriefcaseBusiness,
  Home,
  CarFront,
  GraduationCap,
  Building2,
  HelpCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | The Loan Mitra",
  description:
    "Find answers to common questions about personal, business, home, car, education and loan against property assistance with The Loan Mitra.",
};

const faqGroups = [
  {
    title: "General Questions",
    description: "Learn about The Loan Mitra and how our assistance works.",
    icon: HelpCircle,
    faqs: [
      {
        question: "What is The Loan Mitra?",
        answer:
          "The Loan Mitra is a loan assistance and facilitation service that helps individuals and businesses understand loan options, general eligibility requirements and application processes. We are not a bank or lending institution.",
      },
      {
        question: "Does The Loan Mitra provide loans directly?",
        answer:
          "No. The Loan Mitra does not lend money directly. Loan applications are considered by the respective bank or financial institution, which independently decides whether to approve or decline an application.",
      },
      {
        question: "Which types of loans can I explore?",
        answer:
          "You can explore personal loans, business loans, home loans, loans against property, car loans and education loans, subject to product availability through authorised lending partners.",
      },
      {
        question: "Do you assist customers across India?",
        answer:
          "The Loan Mitra aims to assist customers across India. The availability of specific loan products and application support may depend on the lender, location and applicant profile.",
      },
      {
        question: "Is loan approval guaranteed?",
        answer:
          "No. Loan approval is never guaranteed. The lender evaluates your application, income, credit history, documents and other applicable criteria before making its decision.",
      },
    ],
  },
  {
    title: "Eligibility & Documents",
    description: "Understand the common requirements before applying.",
    icon: FileText,
    faqs: [
      {
        question: "What is the basic eligibility for a loan?",
        answer:
          "Eligibility depends on the loan type and lender. Common factors include age, income, employment or business stability, credit history, repayment capacity and, for secured loans, property or asset-related requirements.",
      },
      {
        question: "Which documents are generally required?",
        answer:
          "Commonly requested documents include PAN, identity and address proof, income proof and recent bank statements. Business, property, vehicle or education-related documents may also be required depending on the loan.",
      },
      {
        question: "Can I apply if I am self-employed?",
        answer:
          "Yes, self-employed individuals and business owners may explore suitable loan products. Lenders may review business vintage, turnover, income tax returns, financial statements and bank transactions.",
      },
      {
        question: "Can I apply if I have a low credit score?",
        answer:
          "You may enquire, but a low credit score can affect eligibility, pricing or approval. Each lender has its own credit assessment policy. Avoid making multiple applications without understanding their potential impact.",
      },
      {
        question: "Do I need to submit original documents?",
        answer:
          "Initial assessment may use copies or digital documents. A lender may later ask to verify originals or provide additional documents. Follow the lender's verified instructions and never hand over original documents without a clear reason and acknowledgement.",
      },
    ],
  },
  {
    title: "Interest Rates, EMI & Charges",
    description: "Understand repayments and loan costs.",
    icon: Percent,
    faqs: [
      {
        question: "What interest rate will I get?",
        answer:
          "Interest rates vary by lender, loan type, credit profile, income, tenure, security and prevailing lending policy. The final rate is decided by the lender and should be confirmed in its official offer or sanction documents.",
      },
      {
        question: "How can I calculate my monthly EMI?",
        answer:
          "You can use the EMI calculator on The Loan Mitra website to estimate your monthly instalment by entering the loan amount, interest rate and repayment tenure. The result is indicative and may differ from the lender's final repayment schedule.",
      },
      {
        question: "Are there processing fees or other charges?",
        answer:
          "Depending on the lender and product, charges may include processing fees, documentation charges, valuation or legal fees, insurance costs and applicable taxes. Ask for a complete written breakdown before accepting an offer.",
      },
      {
        question: "Can I repay my loan early?",
        answer:
          "Prepayment or foreclosure may be allowed depending on the loan agreement and applicable rules. Any charges, restrictions or conditions should be checked directly with the lender before making an early repayment.",
      },
      {
        question: "Does a longer tenure reduce my EMI?",
        answer:
          "A longer tenure generally reduces the monthly EMI for the same principal and interest rate, but it can increase the total interest paid over the life of the loan.",
      },
    ],
  },
  {
    title: "Personal & Business Loans",
    description: "Questions about individual and business financing.",
    icon: BriefcaseBusiness,
    faqs: [
      {
        question: "What can I use a personal loan for?",
        answer:
          "Depending on the lender's terms, a personal loan may be used for eligible personal expenses such as medical needs, travel, education-related expenses or household requirements. Always check the permitted end use.",
      },
      {
        question: "Can a new business apply for a business loan?",
        answer:
          "Some lenders offer products for newer businesses, while others require a minimum operating history. Eligibility depends on the lender's product, business profile, financial records and repayment assessment.",
      },
      {
        question: "Can I apply for a business loan without collateral?",
        answer:
          "Some business loan products may be unsecured, while others require collateral or a guarantee. The lender decides the security requirements based on its product and assessment.",
      },
      {
        question: "What business documents may be needed?",
        answer:
          "Depending on the business structure and lender, documents may include registration records, PAN, GST returns where applicable, bank statements, income tax returns and financial statements.",
      },
    ],
  },
  {
    title: "Home Loan & Loan Against Property",
    description: "Questions about property-related finance.",
    icon: Home,
    faqs: [
      {
        question: "Can I apply for a home loan to purchase a property?",
        answer:
          "Yes, eligible applicants may explore home loan options for purchasing a property. The lender will assess your repayment capacity and conduct legal and technical checks on the property.",
      },
      {
        question: "What is a loan against property?",
        answer:
          "A loan against property is a secured loan where eligible property is offered as security to the lender. The lender assesses the property's ownership, title, value and other factors. Failure to repay may result in enforcement against the secured property under applicable law.",
      },
      {
        question: "Can commercial property be used for a loan against property?",
        answer:
          "Some lenders accept eligible commercial properties as security. Acceptance depends on property type, location, ownership, legal status, valuation and the lender's policy.",
      },
      {
        question: "Will the lender verify my property documents?",
        answer:
          "Yes. For property-backed loans, lenders commonly conduct legal and technical checks, including title verification and property valuation, before deciding on the application.",
      },
    ],
  },
  {
    title: "Car & Education Loans",
    description: "Questions about vehicle and education financing.",
    icon: GraduationCap,
    faqs: [
      {
        question: "Can I get a loan to purchase a new or used car?",
        answer:
          "Lenders may offer finance for new and used vehicles under separate product terms. Vehicle age, valuation, applicant profile and lender policy can affect eligibility.",
      },
      {
        question: "Is a down payment required for a car loan?",
        answer:
          "The amount you need to contribute depends on the vehicle, lender's funding policy, applicant profile and applicable loan-to-value limits. Confirm the amount with the lender before purchase.",
      },
      {
        question: "Can I apply for an education loan to study abroad?",
        answer:
          "Some lenders offer education loans for eligible overseas courses and institutions. Admission status, course, institution, co-applicant profile and security requirements may be considered.",
      },
      {
        question: "Who repays an education loan?",
        answer:
          "The borrower and any co-borrower are responsible according to the loan agreement. Repayment may begin after a lender-defined moratorium or other agreed period. Interest may accrue during the study period, so check the terms carefully.",
      },
    ],
  },
  {
    title: "Application & Safety",
    description: "Important information about applying and protecting your details.",
    icon: ShieldCheck,
    faqs: [
      {
        question: "How do I start an enquiry?",
        answer:
          "Visit the Contact page, select the loan category you are interested in and submit your basic enquiry details. Our team can then discuss the general requirements and possible next steps.",
      },
      {
        question: "How long does loan approval take?",
        answer:
          "Processing time varies by lender, product, completeness of documents, verification requirements and other checks. The lender is responsible for communicating the expected timeline and final decision.",
      },
      {
        question: "Is my personal information safe?",
        answer:
          "Please share information only through verified channels and review our Privacy Policy. Do not send OTPs, passwords, PINs or banking credentials. Avoid sharing sensitive identity or financial documents in an initial general enquiry.",
      },
      {
        question: "Should I pay money to an individual promising guaranteed approval?",
        answer:
          "Be cautious of anyone promising guaranteed approval or demanding unofficial payments. Verify all charges directly with the lender through its official channels and obtain written receipts for any legitimate payment.",
      },
      {
        question: "Who makes the final loan decision?",
        answer:
          "The bank or financial institution makes the final decision on approval, loan amount, interest rate, tenure, fees, security requirements and disbursement. The Loan Mitra does not control these decisions.",
      },
    ],
  },
];

function FAQItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  return (
    <details className="group border-b border-slate-200 py-5 last:border-b-0">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-left">
        <span className="text-base font-semibold leading-7 text-brand-primary transition group-hover:text-brand-orange">
          {question}
        </span>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-surface text-brand-primary transition group-open:rotate-180 group-open:bg-orange-50 group-open:text-brand-orange">
          <ChevronDown className="h-5 w-5" />
        </span>
      </summary>
      <p className="max-w-4xl pt-4 text-sm leading-7 text-slate-600">
        {answer}
      </p>
    </details>
  );
}

export default function FAQsPage() {
  return (
    <>
      <Header />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-brand-primary">
          <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-white/5" />
          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-brand-orange/10" />

          <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
            <div className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white">
                <MessageCircle className="h-4 w-4 text-brand-orange" />
                We're here to help
              </div>

              <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                Frequently Asked{" "}
                <span className="text-brand-orange">Questions</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-blue-100 sm:text-lg">
                Find answers to common questions about loan options,
                eligibility, documents, EMIs and the application process.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-orange px-7 py-4 font-semibold text-white transition hover:bg-orange-600"
                >
                  Ask Your Question
                  <ArrowRight className="h-5 w-5" />
                </Link>

                <Link
                  href="/loan-services"
                  className="inline-flex items-center justify-center rounded-lg border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
                >
                  Explore Loan Services
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Quick navigation */}
        <section className="border-b border-slate-100 bg-white py-10">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <h2 className="mb-5 text-center text-sm font-bold uppercase tracking-wider text-slate-500">
              Browse questions by topic
            </h2>

            <div className="flex flex-wrap justify-center gap-3">
              {faqGroups.map((group) => {
                const Icon = group.icon;
                const id = group.title.toLowerCase().replaceAll(" ", "-").replaceAll("&", "and");

                return (
                  <a
                    key={group.title}
                    href={`#${id}`}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-brand-primary transition hover:border-brand-orange hover:bg-orange-50"
                  >
                    <Icon className="h-4 w-4 text-brand-orange" />
                    {group.title}
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ groups */}
        <section className="bg-brand-surface py-20">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <div className="mb-12 text-center">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-brand-orange">
                Helpful answers
              </p>
              <h2 className="text-3xl font-bold text-brand-primary sm:text-4xl">
                Everything You Need to Know
              </h2>
              <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
                Browse the topics below. Select any question to expand its
                answer.
              </p>
            </div>

            <div className="space-y-7">
              {faqGroups.map((group) => {
                const Icon = group.icon;
                const id = group.title.toLowerCase().replaceAll(" ", "-").replaceAll("&", "and");

                return (
                  <section
                    key={group.title}
                    id={id}
                    className="scroll-mt-28 overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
                  >
                    <div className="mb-5 flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-brand-orange">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-brand-primary">
                          {group.title}
                        </h3>
                        <p className="mt-1 text-sm leading-6 text-slate-500">
                          {group.description}
                        </p>
                      </div>
                    </div>

                    <div className="border-t border-slate-100">
                      {group.faqs.map((faq) => (
                        <FAQItem
                          key={faq.question}
                          question={faq.question}
                          answer={faq.answer}
                        />
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          </div>
        </section>

        {/* Related pages */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-10 text-center">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-brand-orange">
                Explore more
              </p>
              <h2 className="text-3xl font-bold text-brand-primary sm:text-4xl">
                Useful Loan Resources
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  icon: FileText,
                  title: "Documents & Eligibility",
                  description:
                    "Review general eligibility factors and document checklists.",
                  href: "/documents-eligibility",
                  link: "View Requirements",
                },
                {
                  icon: Wallet,
                  title: "EMI Calculator",
                  description:
                    "Estimate your monthly instalment, total interest and repayment.",
                  href: "/emi-calculator",
                  link: "Calculate EMI",
                },
                {
                  icon: Building2,
                  title: "Loan Services",
                  description:
                    "Explore the different loan categories available on our website.",
                  href: "/loan-services",
                  link: "Explore Services",
                },
              ].map((resource) => {
                const Icon = resource.icon;

                return (
                  <div
                    key={resource.title}
                    className="rounded-2xl border border-slate-200 p-7 transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-brand-orange">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 text-xl font-bold text-brand-primary">
                      {resource.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {resource.description}
                    </p>
                    <Link
                      href={resource.href}
                      className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-primary transition hover:text-brand-orange"
                    >
                      {resource.link}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-brand-surface py-20">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <div className="rounded-3xl bg-brand-primary px-7 py-12 text-center sm:px-12 sm:py-16">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-brand-orange">
                <MessageCircle className="h-7 w-7" />
              </div>

              <h2 className="mt-6 text-3xl font-bold text-white sm:text-4xl">
                Still Have Questions?
              </h2>

              <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100">
                Every applicant's situation is different. Contact us to
                discuss your requirements and understand the possible next
                steps.
              </p>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-brand-orange px-8 py-4 font-semibold text-white transition hover:bg-orange-600"
              >
                Contact The Loan Mitra
                <ArrowRight className="h-5 w-5" />
              </Link>

              <p className="mt-5 text-xs leading-6 text-blue-200">
                The Loan Mitra is a loan assistance facilitator, not a lender.
                Loan approval, rates, charges, terms and disbursement are
                determined by the respective lending institution.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

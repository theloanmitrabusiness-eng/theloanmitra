
import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  ArrowRight,
  CheckCircle2,
  UserRound,
  BriefcaseBusiness,
  Home,
  Building2,
  CarFront,
  GraduationCap,
  ShieldCheck,
  Wallet,
  Clock,
  TrendingUp,
  ClipboardCheck,
  Info,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Loan Eligibility Criteria | The Loan Mitra",
  description:
    "Understand general eligibility factors for personal, business, home, property, car and education loans with The Loan Mitra.",
};

const loanCategories = [
  {
    icon: UserRound,
    title: "Personal Loan",
    href: "/personal-loan",
    description:
      "Personal loans are generally assessed on the applicant's income, employment stability, credit profile and repayment capacity.",
    eligibility: [
      "Applicant should meet the lender's minimum and maximum age criteria.",
      "Regular income from employment or another accepted source.",
      "A satisfactory credit history, where required by the lender.",
      "Stable employment or an acceptable source of income.",
      "Existing EMIs and financial obligations should be within the lender's acceptable limits.",
    ],
    factors: [
      "Monthly income",
      "Employment stability",
      "Credit history",
      "Existing loan obligations",
    ],
  },
  {
    icon: BriefcaseBusiness,
    title: "Business Loan",
    href: "/business-loan",
    description:
      "Business loan eligibility is generally assessed using business performance, operating history, turnover and repayment capacity.",
    eligibility: [
      "Applicant and business should meet the lender's age and business constitution requirements.",
      "Business should have an acceptable operating history, where required.",
      "Sufficient turnover and cash flow as assessed by the lender.",
      "Acceptable business and personal credit profile, where applicable.",
      "Business should demonstrate the ability to repay the proposed loan.",
    ],
    factors: [
      "Business vintage",
      "Annual turnover",
      "Cash flow",
      "Business credit profile",
    ],
  },
  {
    icon: Home,
    title: "Home Loan",
    href: "/home-loan",
    description:
      "Home loan eligibility depends on the applicant's financial profile and whether the proposed property meets the lender's requirements.",
    eligibility: [
      "Applicant should meet the lender's age criteria.",
      "Stable income and sufficient repayment capacity.",
      "Acceptable credit history as per lender policy.",
      "Property should meet the lender's legal and technical requirements.",
      "The proposed loan amount should be within the lender's assessment of repayment capacity and property value.",
    ],
    factors: [
      "Income and repayment capacity",
      "Credit history",
      "Property valuation",
      "Property legal status",
    ],
  },
  {
    icon: Building2,
    title: "Loan Against Property",
    href: "/loan-against-property",
    description:
      "Loan Against Property eligibility considers both the applicant's repayment capacity and the property offered as security.",
    eligibility: [
      "Applicant should meet the lender's age criteria.",
      "Adequate income and repayment capacity.",
      "Property ownership and title should satisfy lender requirements.",
      "Property valuation and legal checks must be acceptable to the lender.",
      "The property and proposed loan purpose should meet the lender's policy.",
    ],
    factors: [
      "Property ownership",
      "Property market value",
      "Income and repayment capacity",
      "Legal and technical verification",
    ],
  },
  {
    icon: CarFront,
    title: "Car Loan",
    href: "/car-loan",
    description:
      "Car loan eligibility is generally based on income, repayment capacity, credit profile and the vehicle being financed.",
    eligibility: [
      "Applicant should meet the lender's age criteria.",
      "Regular income and sufficient repayment capacity.",
      "Acceptable credit profile as per lender policy.",
      "Vehicle and dealer details should meet lender requirements.",
      "The requested finance amount should be acceptable to the lender.",
    ],
    factors: [
      "Monthly income",
      "Credit profile",
      "Vehicle details",
      "Existing financial obligations",
    ],
  },
  {
    icon: GraduationCap,
    title: "Education Loan",
    href: "/education-loan",
    description:
      "Education loan eligibility generally considers the student's admission, course and institution, along with co-applicant and repayment-related requirements.",
    eligibility: [
      "Student should have admission or an eligible offer from a recognised institution, as required.",
      "Course and institution should meet lender criteria.",
      "Co-applicant or guarantor may be required, depending on the lender.",
      "Academic records should satisfy the lender's requirements.",
      "Repayment assessment and security requirements may vary by loan scheme and lender.",
    ],
    factors: [
      "Admission and institution",
      "Course eligibility",
      "Co-applicant profile",
      "Repayment and security requirements",
    ],
  },
];

const generalFactors = [
  {
    icon: UserRound,
    title: "Age",
    description:
      "Lenders set minimum and maximum age limits depending on the loan product and repayment period.",
  },
  {
    icon: Wallet,
    title: "Income",
    description:
      "Monthly income, business earnings and available cash flow help lenders assess repayment capacity.",
  },
  {
    icon: ShieldCheck,
    title: "Credit History",
    description:
      "Credit history and repayment behaviour may influence eligibility, pricing and loan terms.",
  },
  {
    icon: Clock,
    title: "Work or Business Stability",
    description:
      "Employment duration or business vintage may be considered according to the lender's policy.",
  },
  {
    icon: TrendingUp,
    title: "Existing Financial Obligations",
    description:
      "Existing EMIs, credit card obligations and other financial commitments may affect the amount a lender is willing to offer.",
  },
  {
    icon: ClipboardCheck,
    title: "Loan Purpose and Profile",
    description:
      "The purpose of the loan, applicant profile and product-specific requirements may influence the lender's assessment.",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-brand-orange">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-brand-primary sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 leading-7 text-slate-600">{description}</p>
    </div>
  );
}

export default function LoanEligibilityPage() {
  return (
    <>
      <Header />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-brand-primary">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/5" />
          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-brand-orange/10" />

          <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
            <div className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white">
                <CheckCircle2 className="h-4 w-4 text-brand-orange" />
                Understand your loan requirements
              </div>

              <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                Check Your{" "}
                <span className="text-brand-orange">Loan Eligibility</span>
                <br />
                Before You Apply
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-blue-100 sm:text-lg">
                Explore general eligibility criteria for different loan
                categories. Understand the factors lenders may consider when
                reviewing your loan application.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-orange px-7 py-4 font-semibold text-white transition hover:bg-orange-600"
                >
                  Discuss Your Eligibility
                  <ArrowRight className="h-5 w-5" />
                </Link>

                <Link
                  href="/documents-eligibility"
                  className="inline-flex items-center justify-center rounded-lg border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
                >
                  View Required Documents
                </Link>
              </div>

              <p className="mt-6 text-sm leading-6 text-blue-200">
                Eligibility requirements vary by lender, loan product,
                applicant profile and applicable policies. Meeting general
                criteria does not guarantee loan approval.
              </p>
            </div>
          </div>
        </section>

        {/* General eligibility factors */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading
              eyebrow="Know before applying"
              title="What Affects Your Loan Eligibility?"
              description="Lenders consider several financial and personal factors when assessing a loan application. The exact assessment differs between lenders and loan products."
            />

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {generalFactors.map((factor) => {
                const Icon = factor.icon;

                return (
                  <div
                    key={factor.title}
                    className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-orange-50 text-brand-orange">
                      <Icon className="h-7 w-7" />
                    </div>

                    <h3 className="text-lg font-bold text-brand-primary">
                      {factor.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {factor.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Loan-wise eligibility */}
        <section className="bg-brand-surface py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading
              eyebrow="Loan-wise eligibility"
              title="Explore Eligibility by Loan Type"
              description="Select the type of loan you are considering and review some common eligibility requirements. These are general guidelines, not fixed approval criteria."
            />

            <div className="grid gap-7 md:grid-cols-2">
              {loanCategories.map((loan, index) => {
                const Icon = loan.icon;

                return (
                  <article
                    key={loan.title}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                  >
                    <div className="border-b border-slate-100 p-6 sm:p-8">
                      <div className="flex items-center gap-4">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-brand-primary text-white">
                          <Icon className="h-7 w-7" />
                        </div>

                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-brand-orange">
                            Loan Category {index + 1}
                          </p>
                          <h3 className="mt-1 text-xl font-bold text-brand-primary sm:text-2xl">
                            {loan.title}
                          </h3>
                        </div>
                      </div>

                      <p className="mt-5 text-sm leading-7 text-slate-600">
                        {loan.description}
                      </p>
                    </div>

                    <div className="p-6 sm:p-8">
                      <h4 className="mb-5 flex items-center gap-2 font-bold text-brand-primary">
                        <CheckCircle2 className="h-5 w-5 text-brand-orange" />
                        General Eligibility Criteria
                      </h4>

                      <ul className="space-y-4">
                        {loan.eligibility.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                          >
                            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-7 rounded-xl bg-slate-50 p-5">
                        <h5 className="text-sm font-bold text-brand-primary">
                          Key Assessment Factors
                        </h5>

                        <div className="mt-3 flex flex-wrap gap-2">
                          {loan.factors.map((factor) => (
                            <span
                              key={factor}
                              className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600"
                            >
                              {factor}
                            </span>
                          ))}
                        </div>
                      </div>

                      <Link
                        href={loan.href}
                        className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-brand-primary transition hover:text-brand-orange"
                      >
                        Explore {loan.title}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Improve eligibility */}
        <section className="bg-white py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-brand-orange">
                Prepare before applying
              </p>

              <h2 className="text-3xl font-bold leading-tight text-brand-primary sm:text-4xl">
                Steps That May Help Strengthen Your Loan Profile
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                Preparing your financial information and understanding your
                existing obligations can help you approach the loan application
                process with greater clarity.
              </p>

              <div className="mt-8 space-y-5">
                {[
                  "Pay existing loan EMIs and credit card dues on time.",
                  "Review your credit report and check for inaccurate information.",
                  "Maintain accurate income and business financial records.",
                  "Understand your existing financial commitments before deciding on a loan amount.",
                  "Choose a loan amount and tenure that suit your repayment capacity.",
                  "Provide complete and accurate information during the application process.",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-green-600" />
                    <p className="text-sm leading-7 text-slate-600">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-brand-primary p-8 text-white sm:p-10">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-brand-orange">
                <ShieldCheck className="h-8 w-8" />
              </div>

              <h3 className="text-2xl font-bold">
                Remember: Eligibility Is Not Approval
              </h3>

              <p className="mt-4 leading-8 text-blue-100">
                General eligibility information can help you understand what
                lenders may assess. However, every lender follows its own
                underwriting, verification and approval process.
              </p>

              <div className="mt-7 rounded-xl border border-white/15 bg-white/10 p-5">
                <p className="text-sm font-semibold text-brand-orange">
                  Important
                </p>
                <p className="mt-2 text-sm leading-7 text-blue-100">
                  No individual or intermediary can guarantee loan approval.
                  Final eligibility, interest rates, loan terms and
                  disbursement are determined by the respective lender.
                </p>
              </div>

              <Link
                href="/contact"
                className="mt-7 inline-flex items-center gap-2 font-semibold text-white transition hover:text-brand-orange"
              >
                Discuss Your Requirements
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Documents link */}
        <section className="bg-brand-surface py-16">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center sm:p-12">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-brand-orange">
                <ClipboardCheck className="h-7 w-7" />
              </div>

              <h2 className="mt-6 text-2xl font-bold text-brand-primary sm:text-3xl">
                Know Which Documents You May Need?
              </h2>

              <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
                Once you understand the general eligibility factors, explore
                the common document checklists for each loan category.
              </p>

              <Link
                href="/documents-eligibility"
                className="mt-7 inline-flex items-center justify-center gap-2 rounded-lg bg-brand-primary px-7 py-4 font-semibold text-white transition hover:bg-blue-900"
              >
                View Documents & Eligibility
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Disclaimer */}
        <section className="bg-white py-12">
          <div className="mx-auto flex max-w-7xl items-start gap-3 px-5 sm:px-8">
            <Info className="mt-1 h-5 w-5 shrink-0 text-brand-orange" />
            <p className="text-sm leading-7 text-slate-500">
              The eligibility information on this page is for general
              educational guidance only. Actual criteria may vary by lender,
              product, applicant profile and applicable policies. The Loan
              Mitra is a loan assistance facilitator, not a bank or lender.
              Final eligibility, approval, interest rates, charges and
              disbursement are determined by the respective financial
              institution. Loan approval is not guaranteed.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

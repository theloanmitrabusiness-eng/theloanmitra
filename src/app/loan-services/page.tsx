
import Link from "next/link";
import {
  ArrowRight,
  Wallet,
  BriefcaseBusiness,
  House,
  Building2,
  CarFront,
  GraduationCap,
  CheckCircle2,
  FileText,
  Headset,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const loanServices = [
  {
    icon: Wallet,
    number: "01",
    title: "Personal Loan",
    description:
      "Explore personal financing options for planned expenses, emergencies, travel, medical needs and other personal requirements.",
    features: [
      "For eligible salaried and self-employed applicants",
      "Understand documentation requirements",
      "Explore available lender options",
    ],
    href: "/personal-loan",
  },
  {
    icon: BriefcaseBusiness,
    number: "02",
    title: "Business Loan",
    description:
      "Explore business financing options for working capital, expansion, equipment purchases and other business requirements.",
    features: [
      "For eligible business owners",
      "Guidance on business documentation",
      "Explore suitable financing options",
    ],
    href: "/business-loan",
  },
  {
    icon: House,
    number: "03",
    title: "Home Loan",
    description:
      "Understand home financing options for purchasing, constructing or improving a residential property.",
    features: [
      "Home purchase financing",
      "Home construction requirements",
      "Guidance on property documents",
    ],
    href: "/home-loan",
  },
  {
    icon: Building2,
    number: "04",
    title: "Loan Against Property",
    description:
      "Explore secured financing options using eligible residential or commercial property as collateral.",
    features: [
      "For eligible property owners",
      "Understand property-related documents",
      "Explore lender-specific terms",
    ],
    href: "/loan-against-property",
  },
  {
    icon: CarFront,
    number: "05",
    title: "Car Loan",
    description:
      "Explore vehicle financing options for purchasing a new or eligible used car, subject to lender policies.",
    features: [
      "New car financing options",
      "Eligible used car financing",
      "Understand repayment requirements",
    ],
    href: "/car-loan",
  },
  {
    icon: GraduationCap,
    number: "06",
    title: "Education Loan",
    description:
      "Explore education financing options for higher studies in India and abroad, subject to lender eligibility.",
    features: [
      "Higher education financing",
      "Guidance on required documents",
      "Understand lender-specific conditions",
    ],
    href: "/education-loan",
  },
];

const steps = [
  {
    number: "01",
    title: "Submit Your Enquiry",
    description:
      "Tell us about your loan requirements and basic financial needs.",
  },
  {
    number: "02",
    title: "Discuss Your Requirements",
    description:
      "Our team can help understand your requirements and relevant loan category.",
  },
  {
    number: "03",
    title: "Explore Loan Options",
    description:
      "Understand available options, eligibility conditions and lender requirements.",
  },
  {
    number: "04",
    title: "Application Assistance",
    description:
      "Get guidance through the application and documentation process.",
  },
];

const faqs = [
  {
    question: "What types of loans can I explore through The Loan Mitra?",
    answer:
      "You can enquire about personal loans, business loans, home loans, loans against property, car loans and education loans. Availability depends on the lender and your eligibility.",
  },
  {
    question: "Does The Loan Mitra directly provide loans?",
    answer:
      "The Loan Mitra provides loan assistance and guidance. Loan funding and final lending decisions are made by the respective financial institution or lender.",
  },
  {
    question: "How do I check my loan eligibility?",
    answer:
      "You can submit a basic enquiry with your loan requirements. Eligibility depends on factors such as income, credit profile, repayment capacity, documents and the lender's policies.",
  },
  {
    question: "Are loan approvals guaranteed?",
    answer:
      "No. Loan approval is never guaranteed. The respective lender evaluates each application and makes the final decision.",
  },
];

export default function LoanServicesPage() {
  return (
    <>
      <Header />

      <main className="overflow-hidden bg-white">
        {/* Hero Section */}
        <section className="relative bg-[#0B2D5B] px-4 py-20 text-white sm:px-6 lg:py-28">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#F58220]/10 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-white/5 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-orange-300">
                Our Loan Services
              </span>

              <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                Explore Loan Options for Your Financial Goals
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-blue-100 sm:text-lg">
                From personal and business financing to home, vehicle and
                education loans, explore different loan categories with
                guidance from The Loan Mitra.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F58220] px-6 py-3.5 font-semibold text-white transition hover:bg-orange-600"
                >
                  Apply for Loan Assistance
                  <ArrowRight size={18} />
                </Link>

                <Link
                  href="/emi-calculator"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
                >
                  Calculate Your EMI
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-blue-100">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-orange-400" />
                  Multiple Loan Categories
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-orange-400" />
                  Application Guidance
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-orange-400" />
                  Customer-Focused Support
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className="px-4 py-16 sm:px-6 lg:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-[#F58220]">
              Find Your Loan Category
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
              Loan Solutions for Different Needs
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Every financial requirement is different. Explore our loan
              categories to understand the available financing options and
              find the category relevant to your requirements.
            </p>
          </div>
        </section>

        {/* Loan Service Cards */}
        <section className="bg-[#F5F8FC] px-4 py-20 sm:px-6 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <span className="text-sm font-bold uppercase tracking-widest text-[#F58220]">
                  Explore Our Services
                </span>
                <h2 className="mt-4 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
                  Our Loan Categories
                </h2>
              </div>

              <p className="max-w-md leading-7 text-slate-600">
                Choose a loan category to learn more about its purpose,
                requirements and application process.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {loanServices.map((service) => {
                const Icon = service.icon;

                return (
                  <div
                    key={service.number}
                    className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#F5F8FC] text-[#F58220] transition group-hover:bg-[#0B2D5B] group-hover:text-white">
                        <Icon size={28} />
                      </div>

                      <span className="text-sm font-bold text-slate-300">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl font-bold text-[#0B2D5B]">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {service.description}
                    </p>

                    <div className="mt-6 flex-1 border-t border-slate-100 pt-5">
                      <p className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                        What you can explore
                      </p>

                      <div className="space-y-3">
                        {service.features.map((feature) => (
                          <div
                            key={feature}
                            className="flex items-start gap-2"
                          >
                            <CheckCircle2
                              size={17}
                              className="mt-0.5 shrink-0 text-[#F58220]"
                            />
                            <span className="text-sm text-slate-600">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Link
                      href={service.href}
                      className="mt-7 inline-flex items-center justify-between border-t border-slate-100 pt-5 text-sm font-semibold text-[#0B2D5B] transition group-hover:text-[#F58220]"
                    >
                      Explore This Loan
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="px-4 py-20 sm:px-6 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
              <div>
                <span className="text-sm font-bold uppercase tracking-widest text-[#F58220]">
                  Why The Loan Mitra
                </span>

                <h2 className="mt-4 text-3xl font-bold leading-tight text-[#0B2D5B] sm:text-4xl">
                  More Clarity Throughout Your Loan Journey
                </h2>

                <p className="mt-5 leading-8 text-slate-600">
                  Choosing a loan involves understanding eligibility,
                  documentation, repayment and lender conditions. We aim
                  to make this process easier to understand through
                  customer-focused assistance.
                </p>

                <Link
                  href="/about"
                  className="mt-8 inline-flex items-center gap-2 font-semibold text-[#F58220] hover:text-[#0B2D5B]"
                >
                  Learn More About Us
                  <ArrowRight size={18} />
                </Link>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl bg-[#F5F8FC] p-7">
                  <FileText size={30} className="text-[#F58220]" />
                  <h3 className="mt-5 font-bold text-[#0B2D5B]">
                    Documentation Guidance
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    Understand the documents generally required for
                    different loan categories.
                  </p>
                </div>

                <div className="rounded-2xl bg-[#F5F8FC] p-7">
                  <Headset size={30} className="text-[#F58220]" />
                  <h3 className="mt-5 font-bold text-[#0B2D5B]">
                    Personalised Assistance
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    Discuss your requirements and understand possible
                    next steps.
                  </p>
                </div>

                <div className="rounded-2xl bg-[#F5F8FC] p-7">
                  <ShieldCheck size={30} className="text-[#F58220]" />
                  <h3 className="mt-5 font-bold text-[#0B2D5B]">
                    Transparent Guidance
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    Get clarity about lender-specific eligibility,
                    conditions and processes.
                  </p>
                </div>

                <div className="rounded-2xl bg-[#F5F8FC] p-7">
                  <CheckCircle2 size={30} className="text-[#F58220]" />
                  <h3 className="mt-5 font-bold text-[#0B2D5B]">
                    Application Support
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    Receive guidance as you navigate the application
                    process with the relevant lender.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="bg-[#F5F8FC] px-4 py-20 sm:px-6 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-[#F58220]">
                Simple Process
              </span>

              <h2 className="mt-4 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
                How Our Loan Assistance Works
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                A simple process to help you understand your options
                and navigate the next steps.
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

        {/* FAQs */}
        <section className="px-4 py-20 sm:px-6 lg:py-24">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12 text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-[#F58220]">
                Common Questions
              </span>

              <h2 className="mt-4 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
                Loan Services FAQs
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
              Take the Next Step
            </span>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Looking for the Right Loan Option?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100">
              Share your requirements with The Loan Mitra and get
              assistance in understanding relevant loan categories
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
            The Loan Mitra provides loan assistance and guidance and is
            not itself a bank or lender. Loan availability, eligibility,
            approval, interest rates, fees and other terms are determined
            by the respective lender. All applications are subject to
            lender assessment and policies.
          </p>
        </section>
      </main>

      <Footer />
    </>
  );
}

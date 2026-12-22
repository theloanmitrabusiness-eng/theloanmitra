
import {
  UserRoundCheck,
  Layers3,
  ClipboardCheck,
  Headset,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";

const benefits = [
  {
    number: "01",
    title: "Personalised Loan Guidance",
    description:
      "Explore loan options based on your financial requirements, profile and goals with assistance from our team.",
    icon: UserRoundCheck,
  },
  {
    number: "02",
    title: "Multiple Lending Options",
    description:
      "Explore available loan products through our lending partner network, subject to lender availability and eligibility.",
    icon: Layers3,
  },
  {
    number: "03",
    title: "Loan Application Assistance",
    description:
      "Understand the documentation, eligibility requirements and application steps involved in exploring a loan.",
    icon: ClipboardCheck,
  },
  {
    number: "04",
    title: "Customer-Focused Support",
    description:
      "Receive clear communication and assistance with your loan enquiry throughout the application journey.",
    icon: Headset,
  },
];

export default function WhyChooseUs() {
  return (
    <section
      aria-labelledby="why-choose-us-heading"
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
    >

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-50 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-orange-50 blur-3xl" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-sm font-semibold text-brand-orange">
            <span className="h-2 w-2 rounded-full bg-brand-orange" />
            Why Choose Us
          </span>

          <h2
            id="why-choose-us-heading"
            className="mt-5 text-3xl font-extrabold tracking-tight text-brand-primary sm:text-4xl lg:text-5xl"
          >
            Why Choose{" "}
            <span className="text-brand-orange">
              The Loan Mitra?
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Finding suitable loan options can involve several
            steps. The Loan Mitra helps individuals and businesses
            explore available financing options, understand lender
            requirements and navigate the loan enquiry process.
          </p>

        </div>

        {/* Benefit Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.number}
                className="group relative overflow-hidden rounded-2xl border border-brand-border bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-brand-orange hover:shadow-xl sm:p-8"
              >

                {/* Card Number */}
                <div className="absolute right-6 top-5 text-4xl font-extrabold text-slate-100 transition-colors group-hover:text-orange-100">
                  {benefit.number}
                </div>

                {/* Icon */}
                <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-surface text-brand-primary transition-all duration-300 group-hover:bg-brand-orange group-hover:text-white">
                  <Icon size={27} strokeWidth={1.8} />
                </div>

                {/* Title */}
                <h3 className="relative mt-7 text-xl font-bold leading-snug text-brand-primary transition-colors group-hover:text-brand-orange">
                  {benefit.title}
                </h3>

                {/* Description */}
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {benefit.description}
                </p>

                {/* Bottom Accent */}
                <div className="mt-7 h-1 w-12 rounded-full bg-brand-orange transition-all duration-300 group-hover:w-20" />

              </div>
            );
          })}

        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-col items-center justify-between gap-6 rounded-2xl bg-brand-primary px-7 py-9 sm:px-10 lg:flex-row">

          <div>
            <h3 className="text-2xl font-bold text-white sm:text-3xl">
              Let's Find Suitable Loan Options for You
            </h3>

            <p className="mt-3 max-w-xl text-sm leading-7 text-blue-100">
              Connect with our team to discuss your financial
              requirements and explore available loan options.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-brand-orange px-7 py-4 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-1 hover:bg-[#E87513] hover:shadow-lg"
          >
            Talk to Our Team
            <ArrowRight size={19} />
          </Link>

        </div>

        {/* Trust Note */}
        <div className="mt-8 flex items-start justify-center gap-2 text-center">
          <CheckCircle2
            size={17}
            className="mt-0.5 shrink-0 text-brand-orange"
          />

          <p className="max-w-2xl text-xs leading-6 text-slate-500">
            The Loan Mitra facilitates loan enquiries and
            application assistance. Loan approval, interest rates,
            eligibility and final terms are determined by the
            respective lending institutions.
          </p>
        </div>

      </div>
    </section>
  );
}
